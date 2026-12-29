import type { Locale } from "@/content/types";
import { localizedPath, type RouteKey } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/utils";

export function pageAlternates(
  locale: Locale,
  route: RouteKey,
  slug?: string,
): {
  canonical: string;
  languages: Record<string, string>;
} {
  const en = localizedPath("en", route, { slug });
  const es = localizedPath("es", route, { slug });
  return {
    canonical: absoluteUrl(locale === "es" ? es : en),
    languages: {
      en: absoluteUrl(en),
      es: absoluteUrl(es),
      "x-default": absoluteUrl(en),
    },
  };
}

export function ogImageUrl(options: {
  title: string;
  subtitle?: string;
  locale?: Locale;
}): string {
  const params = new URLSearchParams({ title: options.title });
  if (options.subtitle) params.set("subtitle", options.subtitle);
  if (options.locale) params.set("locale", options.locale);
  return absoluteUrl(`/api/og?${params.toString()}`);
}

export function pageRobots(index: boolean) {
  return index
    ? { index: true, follow: true }
    : { index: false, follow: true, googleBot: { index: false, follow: true } };
}
