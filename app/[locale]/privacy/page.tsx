import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/content/types";
import { isLocale, localizedPath, t } from "@/lib/i18n";
import { pageAlternates } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { PrivacyControls } from "@/components/privacy-controls";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const title = t(locale, "privacy.title");
  const description = t(locale, "privacy.intro");
  return {
    title,
    description,
    alternates: pageAlternates(locale, "privacy"),
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const sections = [
    ["what", "whatTitle", "whatText"],
    ["visitor", "visitorTitle", "visitorText"],
    ["experiments", "experimentsTitle", "experimentsText"],
    ["controls", "controlsTitle", "controlsText"],
    ["thirdParty", "thirdPartyTitle", "thirdPartyText"],
    ["recruiter", "recruiterTitle", "recruiterText"],
    ["contact", "contactTitle", "contactText"],
  ] as const;
  return (
    <PageShell locale={locale} path={localizedPath(locale, "privacy")}>
      <header className="max-w-3xl">
        <h1 className="heading-gradient font-serif text-4xl font-extrabold tracking-tight sm:text-5xl">
          {t(locale, "privacy.title")}
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">{t(locale, "privacy.intro")}</p>
      </header>
      <div className="mt-10 max-w-3xl space-y-8">
        {sections.map(([id, titleKey, textKey]) => (
          <section key={id} className="border-t border-line pt-6">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-ink">
              {t(locale, `privacy.${titleKey}`)}
            </h2>
            <p className="mt-3 text-base leading-8 text-muted">{t(locale, `privacy.${textKey}`)}</p>
            {id === "controls" ? (
              <PrivacyControls
                optOutLabel={t(locale, "privacy.optOut")}
                optInLabel={t(locale, "privacy.optIn")}
                savedLabel={t(locale, "privacy.optOutSaved")}
              />
            ) : null}
          </section>
        ))}
      </div>
    </PageShell>
  );
}
