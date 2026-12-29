import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { seedCounts } from "@/lib/admin-stats";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const counts = await seedCounts();
  let recentAudit: { id: string; action: string; entity: string; entityId: string | null; actor: string; createdAt: Date }[] = [];
  if (prisma) {
    try {
      recentAudit = await prisma.auditLog.findMany({
        select: { id: true, action: true, entity: true, entityId: true, actor: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 8,
      });
    } catch {
      recentAudit = [];
    }
  }
  const items = [
    { href: "/admin/projects", label: "Projects", value: counts.projects, hint: "Case studies and demos" },
    { href: "/admin/posts", label: "Posts", value: counts.posts, hint: "MDX articles and playgrounds" },
    { href: "/admin/experiments", label: "Experiments", value: counts.experiments, hint: "Hero copy tests" },
    { href: "/admin/recruiter-links", label: "Recruiter links", value: counts.recruiterLinks, hint: "Tracked, revocable links" },
    { href: "/admin/analytics", label: "Events (30d)", value: counts.events30d, hint: "First-party analytics" },
    { href: "/admin/sync", label: "Synced repos", value: counts.selectedRepos, hint: "GitHub metadata sync" },
  ];
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        Overview
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink">
        Portfolio admin
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Publish bilingual content, manage the recruiter view, run hero tests, and read
        aggregate engagement without a third-party analytics script.
      </p>
      {!prisma ? (
        <div className="mt-6 rounded-2xl border border-line bg-panel p-5 text-sm leading-6 text-muted">
          The public site is serving bundled seed content. Connect Neon and run{" "}
          <code className="rounded bg-paper px-1.5 py-0.5">npm run db:migrate</code> and{" "}
          <code className="rounded bg-paper px-1.5 py-0.5">npm run db:seed</code> to turn on
          editing, analytics, and GitHub sync.
        </div>
      ) : null}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-3xl border border-line bg-panel p-5 transition hover:-translate-y-0.5 hover:border-accent/60"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{item.label}</p>
            <p className="mt-3 font-serif text-4xl font-semibold text-ink">{item.value}</p>
            <p className="mt-2 text-sm text-muted">{item.hint}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-4 rounded-3xl border border-line bg-panel p-6 md:grid-cols-2">
        <div>
          <h2 className="text-sm font-bold text-ink">Quick start</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
            <li>Edit a project case study, its demo, and per-locale publish state.</li>
            <li>Write an MDX post and embed a sandboxed playground.</li>
            <li>Start one hero test per locale and promote the winner when it has enough data.</li>
            <li>Create a recruiter link for a specific contact and revoke it when needed.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-ink">Public pages</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold text-accent">
            <Link href="/" className="rounded-full border border-line px-3 py-1.5 hover:border-accent">Home</Link>
            <Link href="/recruiter" className="rounded-full border border-line px-3 py-1.5 hover:border-accent">Recruiter</Link>
            <Link href="/es" className="rounded-full border border-line px-3 py-1.5 hover:border-accent">Español</Link>
            <Link href="/sitemap.xml" className="rounded-full border border-line px-3 py-1.5 hover:border-accent">Sitemap</Link>
          </div>
        </div>
      </div>
      {prisma ? (
        <section className="mt-8 rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-sm font-bold text-ink">Recent admin activity</h2>
          <ul className="mt-4 divide-y divide-line text-sm">
            {recentAudit.map((entry) => (
              <li key={entry.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span className="text-ink">
                  <strong>{entry.action}</strong> {entry.entity}
                  {entry.entityId ? <span className="font-mono text-xs text-muted"> · {entry.entityId}</span> : null}
                </span>
                <span className="text-xs text-muted">
                  {entry.actor} · {entry.createdAt.toISOString().replace("T", " ").slice(0, 16)} UTC
                </span>
              </li>
            ))}
            {recentAudit.length === 0 ? <li className="py-3 text-muted">No admin changes logged yet.</li> : null}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
