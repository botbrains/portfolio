import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/content/types";
import { getProjects } from "@/lib/content";
import { isLocale, localizedPath, t } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { ProjectCard } from "@/components/project-card";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const title = t(locale, "projects.title");
  const description = t(locale, "projects.intro");
  return {
    title,
    description,
    alternates: pageAlternates(locale, "projects"),
    openGraph: {
      title,
      description,
      images: [{ url: ogImageUrl({ title, subtitle: description, locale }) }],
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const projects = (await getProjects(locale)).filter(
    (project) => project.slug !== "portfolio-platform",
  );
  return (
    <PageShell locale={locale} path={localizedPath(locale, "projects")}>
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          {String(projects.length).padStart(2, "0")} {locale === "es" ? "casos" : "case files"}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {t(locale, "projects.title")}
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">{t(locale, "projects.intro")}</p>
      </header>
      {projects.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-line bg-panel p-6 text-muted">
          {t(locale, "projects.noProjects")}
        </p>
      ) : (
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} featured={project.featured} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
