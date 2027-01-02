import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, FileText, Mail, Table2 } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  getAwards,
  getEducation,
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/content";
import { isLocale, localizedPath, t } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { ExperienceList } from "@/components/experience-list";
import { SkillsMatrix } from "@/components/skills-matrix";
import { PrintButton } from "@/components/print-button";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const title = t(locale, "resume.title");
  const description = t(locale, "resume.intro");
  return {
    title,
    description,
    alternates: pageAlternates(locale, "resume"),
    openGraph: {
      title,
      description,
      images: [{ url: ogImageUrl({ title: `Donovan Roberts — ${title}`, subtitle: description, locale }) }],
    },
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const [profile, experiences, allProjects, skills] = await Promise.all([
    getProfile(locale),
    getExperiences(locale),
    getProjects(locale),
    getSkills(locale),
  ]);
  const projects = allProjects.filter(
    (project) => project.slug !== "portfolio-platform",
  );
  const education = getEducation(locale);
  const awards = getAwards(locale);
  const isEs = locale === "es";
  const resumeUrl = absoluteUrl(localizedPath(locale, "resume"));
  const personLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl(),
      jobTitle: profile.headline,
      address: { "@type": "PostalAddress", addressLocality: "Louisville", addressRegion: "KY", addressCountry: "US" },
      sameAs: [profile.github, profile.website],
      knowsAbout: skills.map((skill) => skill.name),
      description: profile.summary,
    },
    url: resumeUrl,
  };

  return (
    <PageShell locale={locale} path={localizedPath(locale, "resume")}>
      <JsonLd data={personLd} />
      <header className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {profile.location}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {t(locale, "resume.title")}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{t(locale, "resume.intro")}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-accent" data-track="contact_click" data-track-label="resume email">
              <Mail className="h-3.5 w-3.5" aria-hidden /> {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent" data-track="outbound_click" data-track-label="resume github">
              github.com/botbrains <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
            <span>{t(locale, "resume.noPhone")}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 lg:justify-end">
          <a
            href={`/api/resume/${locale}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-accent-ink transition hover:opacity-90"
          >
            <FileText className="h-4 w-4" aria-hidden />
            {t(locale, "resume.downloadPdf", { language: isEs ? "Español" : "English" })}
          </a>
          <a
            href={`/api/skills/export?locale=${locale}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent"
          >
            <Table2 className="h-4 w-4 text-accent" aria-hidden />
            {t(locale, "resume.downloadCsv")}
          </a>
          <PrintButton label={t(locale, "resume.print")} />
        </div>
      </header>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
        <a
          href="/api/resume/es"
          className="underline underline-offset-2 hover:text-ink"
        >
          Descargar currículum (PDF en español)
        </a>
        <span aria-hidden>·</span>
        <a
          href="/api/resume/en"
          className="underline underline-offset-2 hover:text-ink"
        >
          Download resume (English PDF)
        </a>
        <span aria-hidden>·</span>
        <Link href={localizedPath(locale, "recruiter")} className="font-semibold text-accent underline underline-offset-2" data-track="role_track_click" data-track-label="resume recruiter">
          {t(locale, "resume.openRecruiter")}
        </Link>
      </div>

      <section className="mt-12 rounded-3xl border border-line bg-panel p-6 sm:p-8">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
          {t(locale, "resume.summary")}
        </h2>
        <p className="mt-4 text-base leading-8 text-ink/90">{profile.summary}</p>
        <p className="mt-4 text-sm leading-6 text-muted">{profile.availability}</p>
      </section>

      <section className="mt-16" aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="font-serif text-3xl font-semibold tracking-tight text-ink">
          {t(locale, "resume.experience")}
        </h2>
        <div className="mt-8">
          <ExperienceList experiences={experiences} locale={locale} />
        </div>
      </section>

      <section className="mt-16" aria-labelledby="resume-projects">
        <h2 id="resume-projects" className="font-serif text-3xl font-semibold tracking-tight text-ink">
          {t(locale, "resume.projects")}
        </h2>
        <div className="mt-6 divide-y divide-line rounded-3xl border border-line bg-panel">
          {projects.map((project) => (
            <article key={project.slug} className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-ink">
                  <Link href={localizedPath(locale, "project", { slug: project.slug })} className="hover:text-accent">
                    {project.title}
                  </Link>
                  {project.liveUrlStatus === "archived" ? (
                    <span className="ml-2 align-middle rounded-full border border-line px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                      {t(locale, "projects.archivedBuild")}
                    </span>
                  ) : null}
                </h3>
                <span className="font-mono text-[11px] text-muted">{project.stack.join(" · ")}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{project.tagline}</p>
              <p className="mt-2 text-sm leading-6 text-ink/80">{project.outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="resume-skills">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="resume-skills" className="font-serif text-3xl font-semibold tracking-tight text-ink">
            {t(locale, "resume.skills")}
          </h2>
          <p className="max-w-xl text-sm leading-6 text-muted">{t(locale, "resume.skillMatrixNote")}</p>
        </div>
        <div className="mt-8">
          <SkillsMatrix skills={skills} locale={locale} />
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">{t(locale, "resume.atsNote")}</p>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-2" aria-labelledby="resume-education">
        <div>
          <h2 id="resume-education" className="font-serif text-3xl font-semibold tracking-tight text-ink">
            {t(locale, "resume.education")}
          </h2>
          <div className="mt-6 space-y-5">
            {education.map((item) => (
              <article key={item.credential} className="border-t border-line pt-5">
                <h3 className="text-base font-bold text-ink">{item.credential}</h3>
                <p className="mt-1 text-sm text-muted">{[item.school, item.location, item.year].filter(Boolean).join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
            {t(locale, "resume.awards")}
          </h2>
          <ul className="mt-6 space-y-3">
            {awards.map((award) => (
              <li key={award} className="border-t border-line pt-4 text-sm leading-6 text-muted">
                {award}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
