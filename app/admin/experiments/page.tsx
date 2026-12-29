import { prisma } from "@/lib/prisma";
import {
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
  primaryButton,
  secondaryButton,
} from "@/components/admin/form-controls";
import {
  createExperimentAction,
  promoteVariantAction,
  setExperimentStatusAction,
} from "@/app/admin/actions";
import { formatDate } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function AdminExperimentsPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; promoted?: string }>;
}) {
  const flags = await searchParams;
  if (!prisma) {
    return (
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Experiments</h1>
        <p className="mt-3 text-sm text-muted">Connect the database to manage hero experiments.</p>
      </div>
    );
  }
  const experiments = await prisma.experiment.findMany({
    include: { variants: { orderBy: [{ isControl: "desc" }, { key: "asc" }] } },
    orderBy: [{ locale: "asc" }, { updatedAt: "desc" }],
  });
  const active = experiments.filter((experiment) => experiment.status === "active");

  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Growth</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Hero experiments</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        One active copy test per locale. The control is required. Assignment is deterministic from a visitor cookie and the experiment key; the homepage is server-rendered from the assigned variant, so there is no flicker. Only the headline, subheadline, and CTA label change — layout, URL, and metadata stay the same.
      </p>
      {flags.created ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">Experiment created as a draft.</p>
      ) : null}
      {flags.promoted ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">Variant promoted to the default hero and experiment completed.</p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
        <span className="rounded-full border border-line px-3 py-1">EN active: {active.find((item) => item.locale === "en")?.key ?? "none"}</span>
        <span className="rounded-full border border-line px-3 py-1">ES active: {active.find((item) => item.locale === "es")?.key ?? "none"}</span>
      </div>

      <div className="mt-8 space-y-6">
        {experiments.map((experiment) => (
          <article key={experiment.id} className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {experiment.locale.toUpperCase()} · {experiment.metric} · minimum {experiment.minVisitors} visitors / {experiment.minDays} days
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-ink">{experiment.key}</h2>
                <p className="mt-1 text-xs text-muted">
                  Started {experiment.startedAt ? formatDate(experiment.startedAt.toISOString(), "en") : "not yet"} · status{" "}
                  <span className={experiment.status === "active" ? "font-bold text-emerald-700 dark:text-emerald-300" : "font-bold text-amber-700 dark:text-amber-300"}>
                    {experiment.status}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {experiment.status !== "active" ? (
                  <form action={setExperimentStatusAction}>
                    <input type="hidden" name="id" value={experiment.id} />
                    <input type="hidden" name="status" value="active" />
                    <button type="submit" className={primaryButton}>Activate</button>
                  </form>
                ) : (
                  <form action={setExperimentStatusAction}>
                    <input type="hidden" name="id" value={experiment.id} />
                    <input type="hidden" name="status" value="paused" />
                    <button type="submit" className={secondaryButton}>Pause</button>
                  </form>
                )}
                {experiment.status !== "completed" ? (
                  <form action={setExperimentStatusAction}>
                    <input type="hidden" name="id" value={experiment.id} />
                    <input type="hidden" name="status" value="completed" />
                    <button type="submit" className={secondaryButton}>Complete</button>
                  </form>
                ) : null}
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {experiment.variants.map((variant) => (
                <div key={variant.id} className="rounded-2xl border border-line bg-paper/60 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                      {variant.key} {variant.isControl ? "· control" : ""} · weight {variant.weight}
                    </p>
                  </div>
                  <p className="mt-2 font-serif text-xl font-semibold leading-tight text-ink">{variant.headline}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{variant.subheadline}</p>
                  <p className="mt-2 text-xs font-semibold text-ink">CTA: {variant.ctaLabel}</p>
                  {experiment.status !== "completed" ? (
                    <form action={promoteVariantAction} className="mt-4">
                      <input type="hidden" name="id" value={experiment.id} />
                      <input type="hidden" name="variantKey" value={variant.key} />
                      <button type="submit" className={secondaryButton}>
                        Promote “{variant.key}” to default
                      </button>
                    </form>
                  ) : null}
                </div>
              ))}
            </div>
          </article>
        ))}
        {experiments.length === 0 ? (
          <p className="rounded-3xl border border-line bg-panel p-6 text-sm text-muted">No experiments yet. Create one below.</p>
        ) : null}
      </div>

      <details className="mt-10 rounded-3xl border border-line bg-panel p-5 sm:p-6">
        <summary className="cursor-pointer text-base font-bold text-ink">Create a new A/B experiment</summary>
        <form action={createExperimentAction} className="mt-5 space-y-5">
          <div className="grid gap-4 md:grid-cols-4">
            <AdminField label="Key" hint="lowercase-hyphens">
              <AdminInput name="key" placeholder="hero-2026-q3" required />
            </AdminField>
            <AdminField label="Locale">
              <AdminSelect name="locale" defaultValue="en">
                <option value="en">English</option>
                <option value="es">Español</option>
              </AdminSelect>
            </AdminField>
            <AdminField label="Min visitors per variant">
              <AdminInput name="minVisitors" type="number" defaultValue={200} min={1} />
            </AdminField>
            <AdminField label="Min days">
              <AdminInput name="minDays" type="number" defaultValue={14} min={1} />
            </AdminField>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <fieldset className="rounded-2xl border border-line p-4">
              <legend className="px-1 text-sm font-bold text-ink">Control</legend>
              <div className="grid gap-3">
                <AdminField label="Headline">
                  <AdminInput name="control_headline" required />
                </AdminField>
                <AdminField label="Subheadline">
                  <AdminTextarea name="control_subheadline" rows={2} required />
                </AdminField>
                <AdminField label="CTA label">
                  <AdminInput name="control_ctaLabel" required />
                </AdminField>
              </div>
            </fieldset>
            <fieldset className="rounded-2xl border border-line p-4">
              <legend className="px-1 text-sm font-bold text-ink">Challenger</legend>
              <div className="grid gap-3">
                <AdminField label="Headline">
                  <AdminInput name="challenger_headline" required />
                </AdminField>
                <AdminField label="Subheadline">
                  <AdminTextarea name="challenger_subheadline" rows={2} required />
                </AdminField>
                <AdminField label="CTA label">
                  <AdminInput name="challenger_ctaLabel" required />
                </AdminField>
              </div>
            </fieldset>
          </div>
          <button type="submit" className={primaryButton}>Create experiment</button>
          <p className="text-xs text-muted">New experiments start as drafts. Activating one pauses any other active test for the same locale.</p>
        </form>
      </details>
    </div>
  );
}
