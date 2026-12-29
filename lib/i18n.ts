import enMessages from "@/messages/en.json";
import esMessages from "@/messages/es.json";
import type { Locale } from "@/content/types";

export type { Locale };

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";

const dictionaries = {
  en: enMessages,
  es: esMessages,
} as const;

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "es";
}

function lookup(messages: unknown, key: string): string | undefined {
  return key.split(".").reduce<unknown>((value, part) => {
    if (value && typeof value === "object" && part in value) {
      return (value as Record<string, unknown>)[part];
    }
    return undefined;
  }, messages) as string | undefined;
}

export function t(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const value =
    lookup(dictionaries[locale], key) ?? lookup(dictionaries.en, key) ?? key;
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (_, name: string) =>
    String(vars[name] ?? `{${name}}`),
  );
}

export function getMessages(locale: Locale) {
  return dictionaries[locale];
}

export type RouteKey =
  | "home"
  | "projects"
  | "project"
  | "blog"
  | "post"
  | "resume"
  | "recruiter"
  | "privacy";

const segments: Record<Locale, Record<Exclude<RouteKey, "home" | "project" | "post">, string>> = {
  en: {
    projects: "projects",
    blog: "blog",
    resume: "resume",
    recruiter: "recruiter",
    privacy: "privacy",
  },
  es: {
    projects: "proyectos",
    blog: "blog",
    resume: "curriculum",
    recruiter: "reclutadores",
    privacy: "privacidad",
  },
};

export function localizedPath(
  locale: Locale,
  route: RouteKey,
  params?: { slug?: string },
): string {
  const prefix = locale === "es" ? "/es" : "";
  switch (route) {
    case "home":
      return prefix || "/";
    case "project":
      return `${prefix}/${segments[locale].projects}/${params?.slug ?? ""}`;
    case "post":
      return `${prefix}/${segments[locale].blog}/${params?.slug ?? ""}`;
    default:
      return `${prefix}/${segments[locale][route]}`;
  }
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function formatDateRange(
  startDate: string,
  endDate: string | null,
  current: boolean,
  locale: Locale,
): string {
  if (!startDate) return locale === "es" ? "Fechas no indicadas" : "Dates not listed";
  const currentLabel = locale === "es" ? "Presente" : "Present";
  return `${startDate} – ${current ? currentLabel : (endDate ?? "")}`;
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
