"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";

const enToEs: Record<string, string> = {
  projects: "proyectos",
  resume: "curriculum",
  recruiter: "reclutadores",
  privacy: "privacidad",
};

const esToEn: Record<string, string> = {
  proyectos: "projects",
  curriculum: "resume",
  reclutadores: "recruiter",
  privacidad: "privacy",
};

export function switchLocalePath(pathname: string, from: Locale): string {
  const clean = pathname.split("?")[0].split("#")[0];
  if (from === "en") {
    if (clean === "/" || clean === "") return "/es";
    const parts = clean.split("/").filter(Boolean);
    const first = enToEs[parts[0]] ?? parts[0];
    return `/es/${[first, ...parts.slice(1)].join("/")}`;
  }
  if (clean === "/es" || clean === "/es/") return "/";
  const withoutLocale = clean.replace(/^\/es/, "") || "/";
  const parts = withoutLocale.split("/").filter(Boolean);
  if (parts.length === 0) return "/";
  const first = esToEn[parts[0]] ?? parts[0];
  return `/${[first, ...parts.slice(1)].join("/")}`;
}

export function LocaleSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname() || "/";
  const target = switchLocalePath(pathname, locale);
  const other: Locale = locale === "en" ? "es" : "en";
  return (
    <Link
      href={target}
      hrefLang={other}
      lang={other}
      className="inline-flex h-9 items-center rounded-lg border border-line bg-panel/60 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {label}
    </Link>
  );
}
