import { prisma } from "@/lib/prisma";
import { heroDefaults } from "@/content/resume";
import { siteUrl } from "@/lib/utils";
import { saveHeroDefaultsAction } from "@/app/admin/actions";
import {
  AdminField,
  AdminInput,
  AdminTextarea,
  primaryButton,
} from "@/components/admin/form-controls";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const flags = await searchParams;
  const defaults = { ...heroDefaults };
  if (prisma) {
    try {
      const rows = await prisma.heroDefault.findMany();
      for (const row of rows) {
        if (row.locale === "en" || row.locale === "es") {
          defaults[row.locale] = {
            headline: row.headline,
            subheadline: row.subheadline,
            ctaLabel: row.ctaLabel,
            ctaHref: row.ctaHref,
          };
        }
      }
    } catch (error) {
      console.error("settings load:", error);
    }
  }
  const checks = [
    { label: "Database", ok: Boolean(process.env.DATABASE_URL) },
    { label: "GitHub OAuth", ok: Boolean(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET && process.env.AUTH_SECRET) },
    { label: "Cron secret", ok: Boolean(process.env.CRON_SECRET) },
    { label: "GitHub sync token (optional)", ok: Boolean(process.env.GITHUB_TOKEN) },
    { label: "Analytics salt", ok: Boolean(process.env.ANALYTICS_SALT) },
    { label: "Google verification (optional)", ok: Boolean(process.env.GOOGLE_SITE_VERIFICATION) },
    { label: "Bing verification (optional)", ok: Boolean(process.env.BING_SITE_VERIFICATION) },
  ];
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Configuration</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        Default hero copy is what visitors see when no experiment is active or after a winner is promoted. Promoting a variant on the Experiments page overwrites these fields for that locale.
      </p>
      {flags.saved ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">Default hero copy saved.</p>
      ) : null}

      <form action={saveHeroDefaultsAction} className="mt-8 space-y-6">
        {(["en", "es"] as const).map((locale) => (
          <fieldset key={locale} className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
            <legend className="px-1 text-base font-bold text-ink">
              Default hero — {locale === "en" ? "English" : "Español"}
            </legend>
            <div className="mt-2 grid gap-4">
              <AdminField label="Headline">
                <AdminInput name={`${locale}_headline`} defaultValue={defaults[locale].headline} required />
              </AdminField>
              <AdminField label="Subheadline">
                <AdminTextarea name={`${locale}_subheadline`} rows={3} defaultValue={defaults[locale].subheadline} required />
              </AdminField>
              <AdminField label="CTA label">
                <AdminInput name={`${locale}_ctaLabel`} defaultValue={defaults[locale].ctaLabel} required />
              </AdminField>
            </div>
          </fieldset>
        ))}
        <button type="submit" className={primaryButton} disabled={!prisma}>
          Save default hero copy
        </button>
        {!prisma ? <p className="text-xs text-muted">Connect the database to save settings.</p> : null}
      </form>

      <section className="mt-10 rounded-3xl border border-line bg-panel p-5 sm:p-6">
        <h2 className="text-base font-bold text-ink">Environment</h2>
        <p className="mt-1 text-xs text-muted">Canonical origin: <span className="font-mono">{siteUrl()}</span></p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {checks.map((check) => (
            <li key={check.label} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper/50 px-3 py-2 text-sm">
              <span className="text-ink">{check.label}</span>
              <span className={check.ok ? "font-semibold text-emerald-700 dark:text-emerald-300" : "font-semibold text-amber-700 dark:text-amber-300"}>
                {check.ok ? "configured" : "missing"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-5 text-muted">
          Secrets are never displayed here. Add the production callback URL to the GitHub OAuth app and set the same environment variables in Vercel. The analytics salt must stay stable so daily visitor hashes work as intended.
        </p>
      </section>
    </div>
  );
}
