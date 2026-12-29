import { createHmac } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { deviceFromUserAgent, isBotUserAgent } from "@/lib/utils";

export const ANALYTICS_EVENT_TYPES = [
  "pageview",
  "engaged",
  "scroll",
  "demo_open",
  "outbound_click",
  "contact_click",
  "hero_cta_click",
  "hero_view",
  "role_track_click",
  "resume_download",
  "skill_export",
  "recruiter_link_open",
] as const;

export type AnalyticsEventType = (typeof ANALYTICS_EVENT_TYPES)[number];

export function hashVisitor(visitorId: string, now = new Date()): string {
  const day = now.toISOString().slice(0, 10);
  const salt = process.env.ANALYTICS_SALT || "portfolio-development-salt";
  return createHmac("sha256", salt).update(`${day}:${visitorId}`).digest("hex");
}

export function hashVisitorStable(visitorId: string): string {
  const salt = process.env.ANALYTICS_SALT || "portfolio-development-salt";
  return createHmac("sha256", salt).update(`experiment:${visitorId}`).digest("hex");
}

export function parseCookies(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const piece of header.split(";")) {
    const index = piece.indexOf("=");
    if (index < 0) continue;
    const key = piece.slice(0, index).trim();
    const value = piece.slice(index + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(value);
      } catch {
        out[key] = value;
      }
    }
  }
  return out;
}

export interface RecordEventInput {
  type: AnalyticsEventType;
  path: string;
  visitorHash: string;
  locale?: string | null;
  referrerHost?: string | null;
  device?: string | null;
  country?: string | null;
  projectSlug?: string | null;
  experimentKey?: string | null;
  variantKey?: string | null;
  recruiterLinkId?: string | null;
  sessionHash?: string | null;
  metadata?: Record<string, unknown> | null;
}

export async function recordEvent(input: RecordEventInput): Promise<boolean> {
  if (!prisma) return false;
  const data = {
    type: input.type,
    path: input.path.slice(0, 300),
    visitorHash: input.visitorHash,
    sessionHash: input.sessionHash ?? null,
    locale: input.locale ?? null,
    referrerHost: input.referrerHost ?? null,
    device: input.device ?? null,
    country: input.country ?? null,
    projectSlug: input.projectSlug ?? null,
    experimentKey: input.experimentKey ?? null,
    variantKey: input.variantKey ?? null,
    recruiterLinkId: input.recruiterLinkId ?? null,
    metadata: (input.metadata ?? undefined) as Prisma.InputJsonValue | undefined,
  };
  try {
    await prisma.analyticsEvent.create({ data });
    return true;
  } catch (error) {
    if (input.recruiterLinkId) {
      try {
        await prisma.analyticsEvent.create({
          data: { ...data, recruiterLinkId: null },
        });
        return true;
      } catch (retryError) {
        console.error("recordEvent retry:", retryError);
        return false;
      }
    }
    console.error("recordEvent:", error);
    return false;
  }
}

export async function logServerEventFromRequest(
  request: Request,
  input: {
    type: AnalyticsEventType;
    path: string;
    locale?: string | null;
    projectSlug?: string | null;
    experimentKey?: string | null;
    variantKey?: string | null;
  },
): Promise<void> {
  if (!prisma) return;
  const userAgent = request.headers.get("user-agent");
  if (isBotUserAgent(userAgent)) return;
  const cookies = parseCookies(request.headers.get("cookie"));
  let visitorId = cookies.pid;
  if (!visitorId) visitorId = crypto.randomUUID();
  let recruiterLinkId: string | null = null;
  if (cookies.rl) {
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
  await recordEvent({
    ...input,
    visitorHash: hashVisitor(visitorId),
    device: deviceFromUserAgent(userAgent),
    country: request.headers.get("x-vercel-ip-country"),
    recruiterLinkId,
  });
}

export async function recordRecruiterOpen(
  linkId: string,
  visitorId: string,
): Promise<void> {
  if (!prisma) return;
  try {
    await prisma.recruiterLink.update({
      where: { id: linkId },
      data: { lastViewedAt: new Date() },
    });
  } catch (error) {
    console.error("recordRecruiterOpen update:", error);
  }
  await recordEvent({
    type: "recruiter_link_open",
    path: "/r/[token]",
    visitorHash: hashVisitor(visitorId),
    recruiterLinkId: linkId,
  });
}

export async function rollupAnalytics(): Promise<{
  rolledUp: number;
  deleted: number;
}> {
  if (!prisma) return { rolledUp: 0, deleted: 0 };
  const now = new Date();
  const startOfToday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
  const rollupStart = new Date(startOfToday.getTime() - 7 * 24 * 60 * 60 * 1000);
  const events = await prisma.analyticsEvent.findMany({
    where: { createdAt: { gte: rollupStart, lt: startOfToday } },
    select: {
      type: true,
      locale: true,
      projectSlug: true,
      experimentKey: true,
      variantKey: true,
      recruiterLinkId: true,
      createdAt: true,
    },
  });
  const grouped = new Map<
    string,
    {
      date: Date;
      metric: string;
      locale: string | null;
      projectSlug: string | null;
      experimentKey: string | null;
      variantKey: string | null;
      recruiterLinkId: string | null;
      value: number;
    }
  >();
  for (const event of events) {
    const date = new Date(
      Date.UTC(
        event.createdAt.getUTCFullYear(),
        event.createdAt.getUTCMonth(),
        event.createdAt.getUTCDate(),
      ),
    );
    const key = [
      date.toISOString(),
      event.type,
      event.locale ?? "",
      event.projectSlug ?? "",
      event.experimentKey ?? "",
      event.variantKey ?? "",
      event.recruiterLinkId ?? "",
    ].join("|");
    const existing = grouped.get(key);
    if (existing) existing.value += 1;
    else {
      grouped.set(key, {
        date,
        metric: event.type,
        locale: event.locale,
        projectSlug: event.projectSlug,
        experimentKey: event.experimentKey,
        variantKey: event.variantKey,
        recruiterLinkId: event.recruiterLinkId,
        value: 1,
      });
    }
  }
  await prisma.dailyMetric.deleteMany({
    where: { date: { gte: rollupStart, lt: startOfToday } },
  });
  if (grouped.size > 0) {
    await prisma.dailyMetric.createMany({ data: [...grouped.values()] });
  }
  const cutoff = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
  const deleted = await prisma.analyticsEvent.deleteMany({
    where: { createdAt: { lt: cutoff } },
  });
  await prisma.rateLimitBucket.deleteMany({
    where: { resetAt: { lt: new Date(now.getTime() - 24 * 60 * 60 * 1000) } },
  });
  return { rolledUp: grouped.size, deleted: deleted.count };
}
