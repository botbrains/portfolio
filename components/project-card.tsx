import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content/types";
import type { ProjectView } from "@/lib/content";
import { localizedPath, t } from "@/lib/i18n";

export function ProjectCard({
  project,
  locale,
  featured = false,
}: {
  project: ProjectView;
  locale: Locale;
  featured?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-panel p-6 transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg motion-reduce:hover:translate-y-0">
      <div className="flex items-start justify-between gap-3">
        {featured ? (
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
            {t(locale, "projects.featured")}
          </span>
        ) : (
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {project.demoType ?? "project"}
          </span>
        )}
        {project.liveUrlStatus === "archived" ? (
          <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[10px] font-semibold text-muted">
            {t(locale, "projects.archivedBuild")}
          </span>
        ) : project.liveUrlStatus === "broken" ? (
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
            {locale === "es" ? "Sitio fuera de línea" : "Live URL offline"}
          </span>
        ) : null}
      </div>
      <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight tracking-tight text-ink">
        <Link
          href={localizedPath(locale, "project", { slug: project.slug })}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {project.title}
        </Link>
      </h3>
      <div className="mt-3 flex-1 space-y-2.5">
        <p className="line-clamp-2 text-sm leading-6 text-muted">
          <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
            {t(locale, "projects.problem")}
          </span>{" "}
          {project.problem}
        </p>
        <p className="line-clamp-2 text-sm leading-6 text-ink/90">
          <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
            {t(locale, "projects.outcome")}
          </span>{" "}
          {project.tagline}
        </p>
      </div>
      <p className="mt-4 font-mono text-[10px] leading-4 text-muted">
        {t(locale, "projects.stack")}: {project.stack.slice(0, 5).join(" · ")}
      </p>
      <div className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent">
        {locale === "es" ? "Leer caso de estudio" : "Read case study"}
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </div>
    </article>
  );
}
