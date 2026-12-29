import { getAnalyticsDashboard } from "@/lib/admin-analytics";
import { primaryButton } from "@/components/admin/form-controls";

export const dynamic = "force-dynamic";

function pct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export default async function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string; locale?: string }>;
}) {
  const params = await searchParams;
  const days = Number.parseInt(params.days ?? "30", 10);
  const locale = params.locale === "en" || params.locale === "es" ? params.locale : "all";
  const data = await getAnalyticsDashboard({ days, locale });
  if (!data) {
    return (
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-3 text-sm text-muted">Connect the database to collect and view first-party analytics.</p>
      </div>
    );
  }
  const maxDaily = Math.max(1, ...data.daily.map((item) => item.pageviews));
  const cards = [
    { label: "Pageviews", value: data.totals.pageviews },
    { label: "Unique visitors", value: data.totals.uniqueVisitors },
    { label: "Demo opens", value: data.totals.demoOpens },
    { label: "Resume downloads", value: data.totals.resumeDownloads },
    { label: "Skill exports", value: data.totals.skillExports },
    { label: "Contact clicks", value: data.totals.contactClicks },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Measurement</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Analytics</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            First-party events only. No raw IP addresses, no third-party scripts, no email pixels. Raw events are retained for 90 days; daily rollups are kept after that.
          </p>
        </div>
        <form className="flex flex-wrap items-end gap-2 rounded-2xl border border-line bg-panel p-3" method="get">
          <label className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
            Window
            <select name="days" defaultValue={String(data.filters.days)} className="ml-2 rounded-lg border border-line bg-paper px-2 py-1.5 text-sm font-medium text-ink">
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
            Locale
            <select name="locale" defaultValue={data.filters.locale} className="ml-2 rounded-lg border border-line bg-paper px-2 py-1.5 text-sm font-medium text-ink">
              <option value="all">All</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </label>
          <button type="submit" className={primaryButton}>Apply</button>
        </form>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-line bg-panel p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{card.label}</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-ink">{card.value}</p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-3xl border border-line bg-panel p-5 sm:p-6">
        <h2 className="text-base font-bold text-ink">Pageviews by day</h2>
        <p className="mt-1 text-xs text-muted">Last {data.filters.days} days, UTC.</p>
        <div className="mt-5 flex h-44 items-end gap-1 overflow-x-auto" role="img" aria-label="Bar chart of daily pageviews">
          {data.daily.map((day) => (
            <div key={day.date} className="group flex min-w-[6px] flex-1 flex-col items-center justify-end gap-1" title={`${day.date}: ${day.pageviews} pageviews, ${day.visitors} visitors`}>
              <div
                className="w-full rounded-t bg-accent/80 transition group-hover:bg-accent"
                style={{ height: `${day.pageviews > 0 ? Math.max(4, Math.round((day.pageviews / maxDaily) * 150)) : 2}px` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
          <span>{data.daily[0]?.date}</span>
          <span>{data.daily[data.daily.length - 1]?.date}</span>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Recruiter engagement funnel</h2>
          <p className="mt-1 text-xs text-muted">Event counts and unique visitors per stage. Stages are not mutually exclusive.</p>
          <div className="mt-4 space-y-3">
            {data.funnel.map((stage) => (
              <div key={stage.key} className="rounded-2xl border border-line bg-paper/50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">{stage.label}</p>
                  <p className="font-mono text-xs text-muted">{stage.events} events · {stage.visitors} visitors</p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-line/50">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${data.totals.pageviews > 0 ? Math.min(100, (stage.visitors / Math.max(1, data.totals.uniqueVisitors)) * 100) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Hero experiments</h2>
          <p className="mt-1 text-xs text-muted">Beta-Binomial posterior, 95% credible intervals. No automatic winner.</p>
          <div className="mt-4 space-y-4">
            {data.experiments.map((experiment) => (
              <div key={experiment.key} className="rounded-2xl border border-line bg-paper/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-ink">{experiment.key}</p>
                  <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    {experiment.locale} · {experiment.status}
                  </span>
                </div>
                <div className="mt-3 space-y-3">
                  {experiment.result.variants.map((variant) => (
                    <div key={variant.key} className="text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-ink">
                          {experiment.variantNames[variant.key] ?? variant.key} ({variant.key})
                        </span>
                        <span className="font-mono text-muted">
                          {variant.conversions}/{variant.visitors} · {pct(variant.rate)} · CI {pct(variant.credibleInterval[0])}–{pct(variant.credibleInterval[1])}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-5 text-muted">
                  {experiment.result.probabilityChallengerBeatsControl == null
                    ? "Need two variants."
                    : `P(challenger beats control) = ${pct(experiment.result.probabilityChallengerBeatsControl)}. `}
                  {experiment.result.ready
                    ? "Enough data collected; review the intervals and promote manually if it is a real improvement."
                    : experiment.result.reason}
                  {" "}Days running: {experiment.daysRunning}.
                </p>
              </div>
            ))}
            {data.experiments.length === 0 ? <p className="text-sm text-muted">No experiments yet.</p> : null}
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Top pages</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {data.topPages.map((page) => (
              <li key={page.path} className="flex items-start justify-between gap-3">
                <span className="break-all font-mono text-xs text-ink">{page.path}</span>
                <span className="shrink-0 font-mono text-xs text-muted">{page.views} · {page.visitors}u</span>
              </li>
            ))}
            {data.topPages.length === 0 ? <li className="text-muted">No pageviews yet.</li> : null}
          </ul>
        </section>
        <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Projects viewed</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {data.topProjects.map((project) => (
              <li key={project.slug} className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs text-ink">{project.slug}</span>
                <span className="shrink-0 font-mono text-xs text-muted">{project.views} · {project.visitors}u</span>
              </li>
            ))}
            {data.topProjects.length === 0 ? <li className="text-muted">No project pageviews yet.</li> : null}
          </ul>
        </section>
        <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Referrers</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {data.sources.map((source) => (
              <li key={source.host} className="flex items-start justify-between gap-3">
                <span className="break-all font-mono text-xs text-ink">{source.host}</span>
                <span className="shrink-0 font-mono text-xs text-muted">{source.views}</span>
              </li>
            ))}
            {data.sources.length === 0 ? <li className="text-muted">Direct traffic only so far.</li> : null}
          </ul>
        </section>
      </div>

      <section className="mt-8 overflow-x-auto rounded-3xl border border-line bg-panel">
        <div className="border-b border-line p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Recruiter links</h2>
          <p className="mt-1 text-xs text-muted">Aggregate per tracked link. Labels are private and never exposed on public pages except as “Shared by”.</p>
        </div>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-5 py-3">Label</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Opens</th>
              <th className="px-5 py-3">Visitors</th>
              <th className="px-5 py-3">Downloads</th>
              <th className="px-5 py-3">Exports</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data.recruiterLinks.map((link) => (
              <tr key={link.id}>
                <td className="px-5 py-3 font-semibold text-ink">{link.label}</td>
                <td className="px-5 py-3 text-xs text-muted">{link.revoked ? "revoked" : "active"}</td>
                <td className="px-5 py-3 font-mono text-xs">{link.opens}</td>
                <td className="px-5 py-3 font-mono text-xs">{link.visitors}</td>
                <td className="px-5 py-3 font-mono text-xs">{link.downloads}</td>
                <td className="px-5 py-3 font-mono text-xs">{link.exports}</td>
              </tr>
            ))}
            {data.recruiterLinks.length === 0 ? (
              <tr><td colSpan={6} className="px-5 py-8 text-center text-muted">No recruiter links yet.</td></tr>
            ) : null}
          </tbody>
        </table>
      </section>
    </div>
  );
}
