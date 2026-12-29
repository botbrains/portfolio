import { NextRequest, NextResponse } from "next/server";
import { assignVariant, experimentCookieName, isVariantAllowed } from "@/lib/experiments";

type Locale = "en" | "es";

const SPANISH_SEGMENTS: Record<string, string> = {
  proyectos: "projects",
  curriculum: "resume",
  reclutadores: "recruiter",
  privacidad: "privacy",
};

const ENGLISH_TO_SPANISH: Record<string, string> = {
  projects: "proyectos",
  resume: "curriculum",
  recruiter: "reclutadores",
  privacy: "privacidad",
};

interface ExperimentConfig {
  key: string;
  locale: Locale;
  variants: { key: string; weight: number; isControl: boolean }[];
}

const configCache = new Map<string, { value: ExperimentConfig | null; at: number }>();

const FALLBACK_EXPERIMENTS: Record<Locale, ExperimentConfig> = {
  en: {
    key: "hero-2026-en",
    locale: "en",
    variants: [
      { key: "control", weight: 50, isControl: true },
      { key: "challenger", weight: 50, isControl: false },
    ],
  },
  es: {
    key: "hero-2026-es",
    locale: "es",
    variants: [
      { key: "control", weight: 50, isControl: true },
      { key: "challenger", weight: 50, isControl: false },
    ],
  },
};

async function getExperimentConfig(
  request: NextRequest,
  locale: Locale,
): Promise<ExperimentConfig | null> {
  const cached = configCache.get(locale);
  if (cached && Date.now() - cached.at < 30_000) return cached.value;
  try {
    const url = new URL("/api/experiments/active", request.url);
    url.searchParams.set("locale", locale);
    const response = await fetch(url, {
      headers: { "x-portfolio-internal": "experiment-config" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Experiment config ${response.status}`);
    const data = (await response.json()) as ExperimentConfig | null;
    const value = data && data.key && Array.isArray(data.variants) ? data : null;
    configCache.set(locale, { value, at: Date.now() });
    return value;
  } catch {
    const fallback = FALLBACK_EXPERIMENTS[locale];
    configCache.set(locale, { value: fallback, at: Date.now() });
    return fallback;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Canonicalise the default locale prefix.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const target = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    return NextResponse.redirect(new URL(`${target}${search}`, request.url), 308);
  }

  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");
  const locale: Locale = isSpanish ? "es" : "en";
  const rest = isSpanish ? pathname.slice(3) || "/" : pathname;
  const parts = rest.split("/").filter(Boolean);
  let internalPath: string;

  if (isSpanish) {
    const first = parts[0];
    if (first && ENGLISH_TO_SPANISH[first]) {
      const remainder = parts.slice(1);
      const target = `/es/${ENGLISH_TO_SPANISH[first]}${remainder.length ? `/${remainder.join("/")}` : ""}`;
      return NextResponse.redirect(new URL(`${target}${search}`, request.url), 308);
    }
    if (first && SPANISH_SEGMENTS[first]) {
      const remainder = parts.slice(1);
      internalPath = `/es/${SPANISH_SEGMENTS[first]}${remainder.length ? `/${remainder.join("/")}` : ""}`;
    } else {
      internalPath = rest === "/" ? "/es" : `/es${rest}`;
    }
  } else {
    internalPath = rest === "/" ? "/en" : `/en${rest}`;
  }

  const internalUrl = request.nextUrl.clone();
  internalUrl.pathname = internalPath;
  internalUrl.search = search;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-portfolio-locale", locale);

  let visitorId = request.cookies.get("pid")?.value;
  const newVisitor = !visitorId;
  if (!visitorId) visitorId = crypto.randomUUID();
  requestHeaders.set("x-portfolio-visitor", visitorId);

  const isHome = internalPath === "/en" || internalPath === "/es";
  let experimentKey: string | null = null;
  let variantKey: string | null = null;

  if (isHome && process.env.HERO_EXPERIMENT_ENABLED !== "false") {
    const config = await getExperimentConfig(request, locale);
    if (config && config.variants.length > 0) {
      experimentKey = config.key;
      const cookieName = experimentCookieName(config.key);
      const existing = request.cookies.get(cookieName)?.value;
      if (isVariantAllowed(existing, config.variants)) {
        variantKey = existing ?? null;
      } else {
        variantKey = await assignVariant(visitorId, config.key, config.variants);
      }
    }
  }

  if (experimentKey && variantKey) {
    requestHeaders.set("x-hero-experiment", experimentKey);
    requestHeaders.set("x-hero-variant", variantKey);
  }

  const response = NextResponse.rewrite(internalUrl, {
    request: { headers: requestHeaders },
  });

  const secure = process.env.NODE_ENV === "production";
  const baseCookie = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 90,
  };

  if (newVisitor) response.cookies.set("pid", visitorId, baseCookie);
  if (experimentKey && variantKey) {
    response.cookies.set(experimentCookieName(experimentKey), variantKey, baseCookie);
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|admin|r(?:/|$)|preview|.*\\..*).*)"],
};
