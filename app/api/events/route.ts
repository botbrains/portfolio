import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  ANALYTICS_EVENT_TYPES,
  hashVisitor,
  hashVisitorStable,
  parseCookies,
  recordEvent,
  type AnalyticsEventType,
} from "@/lib/analytics-server";
import { deviceFromUserAgent, isBotUserAgent, safeReferrerHost } from "@/lib/utils";
import { experimentCookieName } from "@/lib/experiments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const eventSchema = z.object({
  type: z.enum([...ANALYTICS_EVENT_TYPES] as [AnalyticsEventType, ...AnalyticsEventType[]]),
  path: z.string().min(1).max(300),
  locale: z.enum(["en", "es"]).optional(),
  projectSlug: z.string().max(120).optional(),
  experimentKey: z.string().max(120).optional(),
  variantKey: z.string().max(120).optional(),
  referrerHost: z.string().max(160).optional(),
  metadata: z.record(z.unknown()).optional(),
});

const bodySchema = z.union([
  eventSchema,
  z.object({ events: z.array(eventSchema).max(25) }),
]);

function cleanOptional(value?: string | null): string | null {
  if (!value) return null;
  return value.replace(/[^\w.\-/]/g, "").slice(0, 160) || null;
}

export async function POST(request: NextRequest) {
  const userAgent = request.headers.get("user-agent");
  if (isBotUserAgent(userAgent)) {
    return new NextResponse(null, { status: 204 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid event" }, { status: 400 });
  }
  const events = "events" in parsed.data ? parsed.data.events : [parsed.data];

  const cookies = parseCookies(request.headers.get("cookie"));
  let visitorId = cookies.pid;
  let setVisitorCookie = false;
  if (!visitorId) {
    visitorId = crypto.randomUUID();
    setVisitorCookie = true;
  }
  const visitorHash = hashVisitor(visitorId);

  if (prisma) {
    try {
      const bucketKey = `${visitorHash}:${Math.floor(Date.now() / 60000)}`;
      const bucket = await prisma.rateLimitBucket.upsert({
        where: { key: bucketKey },
        create: {
          key: bucketKey,
          count: 1,
          resetAt: new Date(Date.now() + 60_000),
        },
        update: { count: { increment: 1 } },
      });
      if (bucket.count > 90) {
        return NextResponse.json({ error: "Rate limited" }, { status: 429 });
      }
    } catch (error) {
      console.error("rate limit:", error);
    }
  }

  let recruiterLinkId: string | null = null;
  if (cookies.rl && prisma) {
    try {
      const link = await prisma.recruiterLink.findUnique({
        where: { id: cookies.rl },
        select: { id: true, revokedAt: true, expiresAt: true },
      });
      if (
        link &&
        !link.revokedAt &&
        (!link.expiresAt || link.expiresAt.getTime() > Date.now())
      ) {
        recruiterLinkId = link.id;
      }
    } catch {
      recruiterLinkId = null;
    }
  }

  const device = deviceFromUserAgent(userAgent);
  const country = request.headers.get("x-vercel-ip-country");
  const headerReferrer = safeReferrerHost(request.headers.get("referer"));

  for (const event of events) {
    const experimentKey = cleanOptional(event.experimentKey);
    let variantKey = cleanOptional(event.variantKey);
    // Only trust an experiment attribution when the HttpOnly assignment
    // cookie set by the middleware agrees with it.
    if (experimentKey && variantKey) {
      const assigned = cookies[experimentCookieName(experimentKey)];
      if (!assigned || assigned !== variantKey) variantKey = null;
    }
    const referrerHost = event.referrerHost
      ? safeReferrerHost(
          event.referrerHost.startsWith("http")
            ? event.referrerHost
            : `https://${event.referrerHost}`,
        )
      : headerReferrer;
    await recordEvent({
      type: event.type,
      path: event.path,
      locale: event.locale ?? null,
      visitorHash,
      sessionHash: experimentKey ? hashVisitorStable(visitorId) : null,
      referrerHost,
      device,
      country,
      projectSlug: cleanOptional(event.projectSlug),
      experimentKey,
      variantKey,
      recruiterLinkId,
      metadata: event.metadata ?? null,
    });
  }

  const response = new NextResponse(null, { status: 204 });
  if (setVisitorCookie) {
    response.cookies.set("pid", visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 90,
    });
  }
  return response;
}
