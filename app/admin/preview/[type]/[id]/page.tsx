import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { MdxContent } from "@/components/mdx-content";
import { secondaryButton } from "@/components/admin/form-controls";

export const dynamic = "force-dynamic";

export default async function AdminPreviewPage({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  if (!prisma) return <p className="text-sm text-muted">Connect the database to preview drafts.</p>;

  if (type === "post") {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { translations: true },
    });
    if (!post) notFound();
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
          <span>Draft preview · noindex · <strong>{post.slug}</strong> · status {post.status}</span>
          <Link href={`/admin/posts/${post.id}`} className={secondaryButton}>Back to editor</Link>
        </div>
        {post.translations.map((tr) => (
          <article key={tr.id} className="mt-8 border-t border-line pt-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {tr.locale.toUpperCase()} · {tr.published ? "published" : "draft"} · {tr.title}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight">{tr.title}</h1>
            <p className="mt-3 text-lg text-muted">{tr.excerpt}</p>
            <div className="mt-6">
              <MdxContent source={tr.bodyMdx} locale={tr.locale === "es" ? "es" : "en"} />
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (type === "project") {
    const project = await prisma.project.findUnique({
      where: { id },
      include: { translations: true, githubRepo: true },
    });
    if (!project) notFound();
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
          <span>Draft preview · noindex · <strong>{project.slug}</strong> · status {project.status}</span>
          <Link href={`/admin/projects/${project.id}`} className={secondaryButton}>Back to editor</Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
          <span className="rounded-full border border-line px-3 py-1">demo: {project.demoType ?? "none"}</span>
          <span className="rounded-full border border-line px-3 py-1">live URL: {project.liveUrlStatus ?? "unknown"}</span>
          <span className="rounded-full border border-line px-3 py-1">repo: {project.githubRepo?.fullName ?? "none"}</span>
        </div>
        {project.translations.map((tr) => (
          <article key={tr.id} className="mt-10 border-t border-line pt-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {tr.locale.toUpperCase()} · {tr.published ? "published" : "draft"}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight">{tr.title}</h1>
            <p className="mt-3 text-lg text-muted">{tr.tagline}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                ["Problem", tr.problem],
                ["Constraints", tr.constraints],
                ["Role", tr.role],
                ["Actions", tr.actions],
                ["Outcome", tr.outcome],
              ].map(([label, body]) => (
                <div key={label} className="rounded-2xl border border-line bg-panel p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{label}</p>
                  <p className="mt-2 text-sm leading-7 text-ink/90">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">Stack: {tr.stack.join(" · ")}</p>
          </article>
        ))}
      </div>
    );
  }

  notFound();
}
