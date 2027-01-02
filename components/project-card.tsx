import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content/types";
import type { ProjectView } from "@/lib/content";
import { localizedPath, t } from "@/lib/i18n";
import { ProjectPreview } from "@/components/project-preview";

export function ProjectCard({
  project,
  locale,
  featured = false,
}: {
  project: ProjectView;
  locale: Locale;
  featured?: boolean;
}) {
  const archived = project.liveUrlStatus === "archived";
  return (
    <article className="group relative flex h-full flex-col">
      <div className="window-card-frame rounded-2xl p-[2px]">
        <div className="overflow-hidden rounded-[0.875rem] bg-panel">
          <div className="flex items-center gap-2 border-b border-line bg-paper/60 px-3 py-2">
            <span className="flex shrink-0 items-center gap-1" aria-hidden>
              <span className="block h-2 w-2 rounded-[1px] border-[1.5px] border-muted/80" />
              <span className="block h-2 w-2 rounded-[1px] border-[1.5px] border-muted/80" />
              <span className="block h-2 w-2 rounded-[1px] border-[1.5px] border-muted/80" />
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              {project.slug}.case
            </span>
            {archived ? (
              <span className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                {t(locale, "projects.archivedBuild")}
              </span>
            ) : project.liveUrlStatus === "broken" ? (
              <span className="shrink-0 rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-amber-600 dark:text-amber-300">
                {locale === "es" ? "Fuera de línea" : "Offline"}
              </span>
            ) : featured ? (
              <span className="shrink-0 rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-accent">
                {t(locale, "projects.featured")}
              </span>
            ) : null}
          </div>
          <div className="p-3">
            <ProjectPreview slug={project.slug} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-1 flex-col px-1">
        <h3 className="font-serif text-xl font-bold leading-tight tracking-tight text-ink transition group-hover:text-accent">
          <Link
            href={localizedPath(locale, "project", { slug: project.slug })}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <div className="mt-2.5 flex-1 space-y-2">
          <p className="line-clamp-2 text-sm leading-6 text-muted">
            <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              {t(locale, "projects.problem")}
            </span>{" "}
            {project.problem}
          </p>
          <p className="line-clamp-2 text-sm leading-6 text-ink/80">
            <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              {t(locale, "projects.outcome")}
            </span>{" "}
            {project.tagline}
          </p>
        </div>
        <p className="mt-3 font-mono text-[10px] leading-4 text-muted">
          {t(locale, "projects.stack")}: {project.stack.slice(0, 5).join(" · ")}
        </p>
        <div className="mt-2.5 inline-flex items-center gap-1 text-sm font-bold text-accent">
          {locale === "es" ? "Leer caso de estudio" : "Read case study"}
          <ArrowUpRight
            className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </div>
      </div>
    </article>
  );
}
