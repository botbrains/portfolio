import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/i18n";
import {
  AdminField,
  AdminInput,
  primaryButton,
  dangerButton,
} from "@/components/admin/form-controls";
import {
  addGithubRepoAction,
  removeGithubRepoAction,
  syncNowAction,
} from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminSyncPage({
  searchParams,
}: {
  searchParams: Promise<{ added?: string; removed?: string; ran?: string; synced?: string; errors?: string }>;
}) {
  const flags = await searchParams;
  if (!prisma) {
    return (
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">GitHub sync</h1>
        <p className="mt-3 text-sm text-muted">Connect the database to select repositories and run metadata sync.</p>
      </div>
    );
  }
  const [repos, runs] = await Promise.all([
    prisma.githubRepo.findMany({
      include: { project: { select: { slug: true, status: true } } },
      orderBy: [{ selected: "desc" }, { fullName: "asc" }],
    }),
    prisma.githubSyncRun.findMany({ orderBy: { startedAt: "desc" }, take: 10 }),
  ]);

  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Automation</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">GitHub sync</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        Selected repositories sync metadata from the GitHub REST API once a day through Vercel Cron and on demand below. Synced fields never overwrite curated case-study copy. New repositories are never published automatically. A server-only GITHUB_TOKEN enables private repositories and higher rate limits.
      </p>
      {flags.added ? <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">Repository added to the sync list.</p> : null}
      {flags.removed ? <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">Repository removed from the sync list. Its metadata is kept for linked projects.</p> : null}
      {flags.ran ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          Sync finished: {flags.synced ?? "0"} synced, {flags.errors ?? "0"} errors.
        </p>
      ) : null}

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
        <form action={addGithubRepoAction} className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <h2 className="text-base font-bold text-ink">Add a repository</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <AdminField label="Repository" hint="owner/repo or a full github.com URL">
              <AdminInput name="fullName" placeholder="botbrains/Miner4" required />
            </AdminField>
            <button type="submit" className={primaryButton}>Add and sync</button>
          </div>
        </form>
        <form action={syncNowAction} className="flex flex-col justify-between rounded-3xl border border-line bg-panel p-5 sm:p-6">
          <div>
            <h2 className="text-base font-bold text-ink">Sync now</h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Fetch metadata for {repos.filter((repo) => repo.selected).length} selected repositories. Account for broken homepages and archived flags.
            </p>
          </div>
          <button type="submit" className={`${primaryButton} mt-4 self-start`}>Run sync</button>
        </form>
      </div>

      <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-panel">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-5 py-3">Repository</th>
              <th className="px-5 py-3">Selected</th>
              <th className="px-5 py-3">Meta</th>
              <th className="px-5 py-3">Last synced</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {repos.map((repo) => (
              <tr key={repo.id}>
                <td className="px-5 py-4">
                  <p className="font-semibold text-ink">{repo.fullName}</p>
                  <p className="mt-0.5 text-xs text-muted">{repo.description ?? "No description"}</p>
                  {repo.project ? (
                    <p className="mt-1 text-xs text-accent">Linked project: {repo.project.slug} ({repo.project.status})</p>
                  ) : (
                    <p className="mt-1 text-xs text-muted">Not linked to a project</p>
                  )}
                </td>
                <td className="px-5 py-4 text-xs text-muted">
                  {repo.selected ? "Selected" : "Not selected"}
                  {repo.archived ? <span className="ml-2 rounded-full bg-amber-500/10 px-2 py-0.5 text-amber-700 dark:text-amber-300">archived</span> : null}
                </td>
                <td className="px-5 py-4 text-xs text-muted">
                  ★ {repo.stars} · {repo.license ?? "no license"}
                  {repo.liveUrlOk === false ? <span className="mt-1 block text-amber-700 dark:text-amber-300">homepage not ok</span> : null}
                </td>
                <td className="px-5 py-4 text-xs text-muted">
                  {repo.lastSyncedAt ? formatDate(repo.lastSyncedAt.toISOString(), "en") : "Never"}
                </td>
                <td className="px-5 py-4 text-right">
                  {repo.selected ? (
                    <form action={removeGithubRepoAction}>
                      <input type="hidden" name="id" value={repo.id} />
                      <button type="submit" className={dangerButton}>Remove from sync</button>
                    </form>
                  ) : null}
                </td>
              </tr>
            ))}
            {repos.length === 0 ? (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-muted">No repositories selected yet.</td></tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <section className="mt-8 rounded-3xl border border-line bg-panel p-5 sm:p-6">
        <h2 className="text-base font-bold text-ink">Recent sync runs</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {runs.map((run) => (
            <li key={run.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-line bg-paper/50 p-3">
              <div>
                <p className="font-semibold text-ink">{run.status}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {run.startedAt.toISOString()} → {run.finishedAt ? run.finishedAt.toISOString() : "running"}
                </p>
                {Array.isArray(run.errors) && run.errors.length > 0 ? (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-300">{run.errors.map((entry) => String(entry)).join(" · ")}</p>
                ) : null}
              </div>
              <pre className="max-w-full overflow-x-auto rounded-xl bg-paper px-2 py-1 font-mono text-[10px] text-muted">
                {JSON.stringify(run.stats ?? {}, null, 0)}
              </pre>
            </li>
          ))}
          {runs.length === 0 ? <li className="text-muted">No sync runs yet.</li> : null}
        </ul>
      </section>
    </div>
  );
}
