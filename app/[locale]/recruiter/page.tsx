import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/content/types";
import { isLocale, t } from "@/lib/i18n";
import { pageAlternates, pageRobots } from "@/lib/seo";
import { RecruiterView } from "@/components/recruiter-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return {
    title: t(locale, "recruiter.title"),
    description: t(locale, "recruiter.intro"),
    alternates: pageAlternates(locale, "recruiter"),
    robots: pageRobots(false),
  };
}

export default async function RecruiterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  return <RecruiterView locale={locale} />;
}
