import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { primaryButton, secondaryButton } from "@/components/admin/form-controls";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  if (!prisma) {
    return (
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="mt-3 text-sm text-muted">Connect the database to edit projects.</p>
      </div>
    );
  }
  const projects = await prisma.project.findMany({
    include: {
      translations: { select: { locale: true, published: true } },
      githubRepo: { select: { fullName: true } },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Content</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Projects</h1>
          <p className="mt-2 text-sm text-muted">Curated case studies, demos, and synced repository links.</p>
        </div>
        <Link href="/admin/projects/new" className={primaryButton}>
          <Plus className="h-4 w-4" aria-hidden />
          New project
        </Link>
      </div>
      <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-panel">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-5 py-3">Project</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Locales</th>
              <th className="px-5 py-3">GitHub</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {projects.map((project) => {
              const en = project.translations.find((item) => item.locale === "en");
              const es = project.translations.find((item) => item.locale === "es");
              return (
                <tr key={project.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{project.slug}</p>
                    <p className="mt-0.5 text-xs text-muted">{project.featured ? "Featured" : "Not featured"} · order {project.sortOrder}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={project.status === "published" ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300" : "rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300"}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">
                    EN {en?.published ? "✓" : "draft"} · ES {es?.published ? "✓" : "draft"}
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{project.githubRepo?.fullName ?? "—"}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/preview/project/${project.id}`} className={secondaryButton}>Preview</Link>
                      <Link href={`/admin/projects/${project.id}`} className={secondaryButton}>Edit</Link>
                    </div>
                  </td>
                </tr>
              );
            })}
            {projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted">No projects yet.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
