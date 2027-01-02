import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/content/types";
import { getProjects } from "@/lib/content";
import { isLocale, localizedPath, t } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { ProjectCard } from "@/components/project-card";
import { WavyDivider } from "@/components/wavy-divider";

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
      <header className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
          {String(projects.length).padStart(2, "0")} {locale === "es" ? "casos" : "case files"}
        </p>
        <h1 className="heading-gradient mt-3 font-serif text-4xl font-extrabold tracking-tight sm:text-5xl">
          {t(locale, "projects.title")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted">{t(locale, "projects.intro")}</p>
        <WavyDivider className="mx-auto mt-5 max-w-xs opacity-80" />
      </header>
      {projects.length === 0 ? (
        <p className="mx-auto mt-12 max-w-xl rounded-2xl border border-line bg-panel p-6 text-center text-muted">
          {t(locale, "projects.noProjects")}
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} featured={project.featured} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
