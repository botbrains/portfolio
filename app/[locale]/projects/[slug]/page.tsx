import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, ShieldAlert } from "lucide-react";
import type { Locale } from "@/content/types";
import { getProject, getSkills } from "@/lib/content";
import { isLocale, localizedPath, t, formatDate } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { DemoFrame } from "@/components/demo-frame";
import { BreadcrumbsJsonLd, JsonLd } from "@/components/json-ld";
import { WindowFrame } from "@/components/window-frame";
import { siteUrl, absoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const project = await getProject(slug, locale);
  if (!project) return { title: "Project" };
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: pageAlternates(locale, "project", project.slug),
    openGraph: {
      title: project.seoTitle,
      description: project.seoDescription,
      type: "article",
      images: [{ url: ogImageUrl({ title: project.title, subtitle: project.tagline, locale }) }],
    },
    twitter: { card: "summary_large_image", title: project.seoTitle, description: project.seoDescription },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const project = await getProject(slug, locale);
  if (!project) notFound();
  const skills = await getSkills(locale);
  const related = skills
    .map((skill) => ({
      skill: skill.name,
      evidence: skill.evidence.filter((item) => item.href?.includes(`/${project.slug}`)),
    }))
    .filter((item) => item.evidence.length > 0)
    .slice(0, 4);

  const sections = [
    { title: t(locale, "projects.problem"), body: project.problem },
    { title: t(locale, "projects.constraints"), body: project.constraints },
    { title: t(locale, "projects.role"), body: project.role },
    { title: t(locale, "projects.actions"), body: project.actions },
    { title: t(locale, "projects.outcome"), body: project.outcome, accent: true },
  ];

  const projectUrl = absoluteUrl(localizedPath(locale, "project", { slug: project.slug }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.tagline,
    abstract: project.outcome,
    url: projectUrl,
    author: { "@type": "Person", name: "Donovan Roberts", url: siteUrl() },
    keywords: project.stack.join(", "),
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    ...(project.liveUrl && project.liveUrlStatus !== "broken" && project.liveUrlStatus !== "archived"
      ? { sameAs: [project.liveUrl] }
      : {}),
  };

  return (
    <PageShell locale={locale} path={localizedPath(locale, "project", { slug: project.slug })} projectSlug={project.slug}>
      <JsonLd data={jsonLd} />
      <BreadcrumbsJsonLd
        items={[
          { name: t(locale, "common.home"), url: absoluteUrl(localizedPath(locale, "home")) },
          { name: t(locale, "projects.title"), url: absoluteUrl(localizedPath(locale, "projects")) },
          { name: project.title, url: projectUrl },
        ]}
      />

      <Link
        href={localizedPath(locale, "projects")}
        className="nav-link inline-flex items-center gap-1.5 text-sm font-bold text-muted"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t(locale, "projects.backToProjects")}
      </Link>

      <header className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <div>
          {project.liveUrlStatus === "archived" ? (
            <span className="rounded-md border border-line bg-panel px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              {t(locale, "projects.archivedBuild")}
            </span>
          ) : project.featured ? (
            <span className="rounded-md bg-accent/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
              {t(locale, "projects.featured")}
            </span>
          ) : null}
          <h1 className="heading-gradient mt-4 max-w-4xl font-serif text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{project.tagline}</p>
        </div>

        <aside>
          <WindowFrame title="project.meta" titleBar="subtle" bodyClassName="p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {t(locale, "projects.stack")}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span key={item} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-muted">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-4 space-y-2.5">
              {project.liveUrl && project.liveUrlStatus !== "broken" && project.liveUrlStatus !== "archived" ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-outline flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold"
                  data-track="outbound_click"
                  data-track-label={`${project.slug} live`}
                >
                  {t(locale, "projects.live")}
                  <ExternalLink className="h-4 w-4 text-accent" aria-hidden />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-outline flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold"
                  data-track="outbound_click"
                  data-track-label={`${project.slug} repository`}
                >
                  {t(locale, "projects.repo")}
                  <Github className="h-4 w-4 text-accent" aria-hidden />
                </a>
              ) : null}
            </div>
            {project.liveUrlStatus === "archived" ? (
              <div className="mt-4 rounded-xl border border-line bg-paper p-3 text-xs leading-5 text-muted">
                {t(locale, "projects.archivedNote")}
              </div>
            ) : null}
            {project.liveUrlStatus === "broken" ? (
              <div className="mt-4 flex gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{t(locale, "projects.liveBroken")}</span>
              </div>
            ) : null}
            {project.github?.lastPushedAt ? (
              <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-muted">
                <div className="flex justify-between gap-2">
                  <dt>{t(locale, "projects.repoMeta")}</dt>
                  <dd className="font-mono">{project.github.fullName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>{t(locale, "projects.stars")}</dt>
                  <dd className="font-mono">{project.github.stars}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>{t(locale, "projects.lastPush")}</dt>
                  <dd className="font-mono">{formatDate(project.github.lastPushedAt, locale)}</dd>
                </div>
                {project.github.archived ? (
                  <div className="flex justify-between gap-2">
                    <dt>{t(locale, "projects.archived")}</dt>
                    <dd className="font-mono">yes</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
          </WindowFrame>
        </aside>
      </header>

      {project.demoType === "iframe" && project.demoUrl ? (
        <section className="mt-12" aria-label={t(locale, "projects.demo")}>
          <DemoFrame
            title={project.title}
            src={project.demoUrl}
            eyebrow={t(locale, "projects.demo")}
            launchLabel={t(locale, "projects.launchDemo")}
            loadingLabel={t(locale, "projects.demoLoading")}
            readyLabel={t(locale, "projects.demoReady")}
            note={t(locale, "projects.demoIframeNote")}
            externalLabel={t(locale, "projects.openDemo")}
          />
        </section>
      ) : project.demoUrl ? (
        <section className="mt-12" aria-label={t(locale, "projects.demo")}>
          <WindowFrame title="demo" bodyClassName="p-6 sm:p-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              {t(locale, "projects.demo")}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              {t(locale, "projects.demoLinkNote")}
            </p>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-gradient mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold"
              data-track="outbound_click"
              data-track-label={`${project.slug} demo`}
            >
              {t(locale, "projects.openDemo")}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </WindowFrame>
        </section>
      ) : null}

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className={
                section.accent
                  ? "rounded-2xl border border-accent/40 bg-accent/5 p-6 sm:p-8"
                  : "panel-card p-6 sm:p-8"
              }
            >
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                {section.title}
              </h2>
              <p className="mt-3 text-base leading-8 text-ink/90">{section.body}</p>
            </section>
          ))}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          {related.length > 0 ? (
            <WindowFrame title="related.proof" titleBar="subtle" bodyClassName="p-5">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                {t(locale, "projects.related")}
              </h2>
              <ul className="mt-3 space-y-3">
                {related.map((item) => (
                  <li key={item.skill} className="text-sm">
                    <p className="font-bold text-ink">{item.skill}</p>
                    {item.evidence.map((evidence, index) => (
                      <p key={index} className="mt-1 text-xs leading-5 text-muted">
                        {evidence.detail}
                      </p>
                    ))}
                  </li>
                ))}
              </ul>
            </WindowFrame>
          ) : null}
          <p className="text-xs leading-5 text-muted">{t(locale, "projects.sourceNote")}</p>
        </aside>
      </div>
    </PageShell>
  );
}
