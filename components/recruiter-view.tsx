import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  Mail,
  ShieldCheck,
  Table2,
  Wrench,
} from "lucide-react";
import type { Locale } from "@/content/types";
import { getProfile, getProjects } from "@/lib/content";
import { localizedPath, t } from "@/lib/i18n";
import { AnalyticsBeacon } from "@/components/analytics-beacon";

export async function RecruiterView({
  locale,
  sharedBy,
  analyticsPath,
}: {
  locale: Locale;
  sharedBy?: string;
  analyticsPath?: string;
}) {
  const [profile, projects] = await Promise.all([
    getProfile(locale),
    getProjects(locale),
  ]);
  const isEs = locale === "es";
  const recruiterPath = localizedPath(locale, "recruiter");
  const tracks = [
    {
      id: "support",
      icon: ShieldCheck,
      title: t(locale, "recruiter.trackSupport"),
      summary: t(locale, "recruiter.trackSupportSummary"),
      proof: t(locale, "recruiter.trackSupportProof"),
    },
    {
      id: "field",
      icon: Wrench,
      title: t(locale, "recruiter.trackField"),
      summary: t(locale, "recruiter.trackFieldSummary"),
      proof: t(locale, "recruiter.trackFieldProof"),
    },
    {
      id: "development",
      icon: Code2,
      title: t(locale, "recruiter.trackDevelopment"),
      summary: t(locale, "recruiter.trackDevelopmentSummary"),
      proof: t(locale, "recruiter.trackDevelopmentProof"),
    },
    {
      id: "ai",
      icon: Bot,
      title: t(locale, "recruiter.trackAi"),
      summary: t(locale, "recruiter.trackAiSummary"),
      proof: t(locale, "recruiter.trackAiProof"),
    },
  ];
  const topProjects = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      <AnalyticsBeacon locale={locale} path={analyticsPath ?? recruiterPath} />
      <Link
        href={localizedPath(locale, "home")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t(locale, "recruiter.backHome")}
      </Link>

      <header className="mt-6 rounded-[2rem] border border-line bg-panel p-6 sm:p-10">
        {sharedBy ? (
          <p className="mb-4 inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            {t(locale, "recruiter.personalLink", { label: sharedBy })}
          </p>
        ) : null}
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          {profile.location} · {isEs ? "Para reclutadores" : "For recruiters"}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl">
          {t(locale, "recruiter.title")}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{t(locale, "recruiter.intro")}</p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{t(locale, "recruiter.audienceNote")}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#downloads"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink transition hover:opacity-90"
            data-track="role_track_click"
            data-track-label="recruiter downloads"
          >
            <Download className="h-4 w-4" aria-hidden />
            {t(locale, "recruiter.downloads")}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent"
            data-track="contact_click"
            data-track-label="recruiter hero email"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden />
            {t(locale, "recruiter.emailCta")}
          </a>
        </div>
        <nav aria-label={t(locale, "recruiter.roleTracks")} className="mt-8 flex flex-wrap gap-2 border-t border-line pt-5">
          <span className="w-full text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {t(locale, "recruiter.roleTracks")}
          </span>
          {tracks.map((track) => (
            <a
              key={track.id}
              href={`#${track.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-accent"
            >
              <track.icon className="h-3.5 w-3.5 text-accent" aria-hidden />
              {track.title}
            </a>
          ))}
        </nav>
      </header>

      <section className="mt-14 space-y-5" aria-label={t(locale, "recruiter.topProof")}>
        {tracks.map((track) => (
          <article key={track.id} id={track.id} className="scroll-mt-24 rounded-3xl border border-line bg-panel p-6 sm:p-8">
            <div className="grid gap-5 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <track.icon className="h-5 w-5" aria-hidden />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
                  {track.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">{track.summary}</p>
              </div>
              <div className="rounded-2xl border border-line bg-paper/60 p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {t(locale, "recruiter.topProof")}
                </p>
                <p className="mt-3 text-base leading-8 text-ink/90">{track.proof}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-14" aria-labelledby="recruiter-work">
        <h2 id="recruiter-work" className="font-serif text-3xl font-semibold tracking-tight text-ink">
          {isEs ? "Proyectos para revisar" : "Projects worth a look"}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {topProjects.map((project) => (
            <article key={project.slug} className="flex flex-col rounded-3xl border border-line bg-panel p-5">
              <h3 className="font-serif text-xl font-semibold leading-tight text-ink">
                <Link href={localizedPath(locale, "project", { slug: project.slug })} className="hover:text-accent">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{project.outcome}</p>
              <Link
                href={localizedPath(locale, "project", { slug: project.slug })}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent"
              >
                {isEs ? "Ver caso" : "Read case study"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="downloads" className="mt-14 scroll-mt-24 rounded-[2rem] border border-accent/30 bg-accent/5 p-6 sm:p-10" aria-labelledby="downloads-heading">
        <h2 id="downloads-heading" className="font-serif text-3xl font-semibold tracking-tight text-ink">
          {t(locale, "recruiter.downloads")}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{t(locale, "recruiter.downloadsNote")}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="/api/resume/en"
            className="flex items-center gap-3 rounded-2xl border border-line bg-panel px-4 py-3 text-sm font-bold text-ink transition hover:border-accent"
          >
            <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            {t(locale, "recruiter.downloadPdfEn")}
          </a>
          <a
            href="/api/resume/es"
            className="flex items-center gap-3 rounded-2xl border border-line bg-panel px-4 py-3 text-sm font-bold text-ink transition hover:border-accent"
          >
            <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            {t(locale, "recruiter.downloadPdfEs")}
          </a>
          <a
            href="/api/skills/export?locale=en"
            className="flex items-center gap-3 rounded-2xl border border-line bg-panel px-4 py-3 text-sm font-bold text-ink transition hover:border-accent"
          >
            <Table2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            {t(locale, "recruiter.downloadCsv")}
          </a>
          <a
            href="/api/skills/export?locale=es"
            className="flex items-center gap-3 rounded-2xl border border-line bg-panel px-4 py-3 text-sm font-bold text-ink transition hover:border-accent"
          >
            <Table2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            {t(locale, "recruiter.downloadCsvEs")}
          </a>
        </div>
      </section>

      <section className="mt-14 grid gap-6 rounded-[2rem] border border-line bg-ink p-8 text-paper sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight">{t(locale, "recruiter.contactTitle")}</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-paper/70">{t(locale, "recruiter.contactText")}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink transition hover:opacity-90"
            data-track="contact_click"
            data-track-label="recruiter contact email"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {t(locale, "recruiter.emailCta")}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent"
            data-track="outbound_click"
            data-track-label="recruiter github"
          >
            <Github className="h-4 w-4" aria-hidden />
            {t(locale, "recruiter.githubCta")}
          </a>
          <a
            href={profile.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent"
            data-track="outbound_click"
            data-track-label="recruiter one4.dev"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            {t(locale, "recruiter.siteCta")}
          </a>
        </div>
      </section>

      <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">{t(locale, "recruiter.privacyNote")}</p>
      <p className="mt-2 text-xs text-muted">{t(locale, "recruiter.noindexNote")}</p>
    </>
  );
}
