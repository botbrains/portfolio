import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/i18n";
import { RecruiterLinkForm } from "@/components/admin/recruiter-link-form";
import { dangerButton } from "@/components/admin/form-controls";
import { revokeRecruiterLinkAction } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminRecruiterLinksPage({
  searchParams,
}: {
  searchParams: Promise<{ revoked?: string }>;
}) {
  const flags = await searchParams;
  if (!prisma) {
    return (
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Recruiter links</h1>
        <p className="mt-3 text-sm text-muted">Connect the database to create tracked recruiter links.</p>
      </div>
    );
  }
  const links = await prisma.recruiterLink.findMany({
    include: { _count: { select: { events: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Distribution</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Recruiter links</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        Tracked links open the recruiter view with a private attribution cookie. Links are noindexed, expiring, and revocable. No email pixels and no personal data beyond the label you choose.
      </p>
      {flags.revoked ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">Link revoked.</p>
      ) : null}

      <div className="mt-8">
        <RecruiterLinkForm />
      </div>

      <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-panel">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-5 py-3">Label</th>
              <th className="px-5 py-3">Created</th>
              <th className="px-5 py-3">Expires</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Events</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {links.map((link) => {
              const expired = Boolean(link.expiresAt && link.expiresAt.getTime() < Date.now());
              const active = !expired && !link.revokedAt;
              return (
                <tr key={link.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{link.label}</p>
                    {link.note ? <p className="mt-1 text-xs text-muted">{link.note}</p> : null}
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{formatDate(link.createdAt.toISOString(), "en")}</td>
                  <td className="px-5 py-4 text-xs text-muted">
                    {link.expiresAt ? formatDate(link.expiresAt.toISOString(), "en") : "Never"}
                  </td>
                  <td className="px-5 py-4">
                    <span className={active ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300" : "rounded-full bg-slate-500/10 px-2.5 py-1 text-xs font-semibold text-muted"}>
                      {link.revokedAt ? "revoked" : expired ? "expired" : "active"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{link._count.events}</td>
                  <td className="px-5 py-4 text-right">
                    {active ? (
                      <form action={revokeRecruiterLinkAction}>
                        <input type="hidden" name="id" value={link.id} />
                        <button type="submit" className={dangerButton}>Revoke</button>
                      </form>
                    ) : null}
                  </td>
                </tr>
              );
            })}
            {links.length === 0 ? (
              <tr><td colSpan={6} className="px-5 py-10 text-center text-muted">No tracked links yet.</td></tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
