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
import { WindowFrame } from "@/components/window-frame";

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
      id: "development",
      icon: Code2,
      title: t(locale, "recruiter.trackDevelopment"),
      summary: t(locale, "recruiter.trackDevelopmentSummary"),
      proof: t(locale, "recruiter.trackDevelopmentProof"),
    },
    {
      id: "field",
      icon: Wrench,
      title: t(locale, "recruiter.trackField"),
      summary: t(locale, "recruiter.trackFieldSummary"),
      proof: t(locale, "recruiter.trackFieldProof"),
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
        className="nav-link inline-flex items-center gap-1.5 text-sm font-bold text-muted"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t(locale, "recruiter.backHome")}
      </Link>

      <WindowFrame title="recruiter.view" className="mt-6">
        <header className="p-6 sm:p-10">
          {sharedBy ? (
            <p className="mb-4 inline-flex rounded-md bg-accent/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              {t(locale, "recruiter.personalLink", { label: sharedBy })}
            </p>
          ) : null}
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
            {profile.location} · {isEs ? "Para reclutadores" : "For recruiters"}
          </p>
          <h1 className="heading-gradient mt-3 max-w-3xl font-serif text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
            {t(locale, "recruiter.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{t(locale, "recruiter.intro")}</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{t(locale, "recruiter.audienceNote")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#downloads"
              className="button-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold"
              data-track="role_track_click"
              data-track-label="recruiter downloads"
            >
              <Download className="h-4 w-4" aria-hidden />
              {t(locale, "recruiter.downloads")}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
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
                className="button-outline inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
              >
                <track.icon className="h-3.5 w-3.5 text-accent" aria-hidden />
                {track.title}
              </a>
            ))}
          </nav>
        </header>
      </WindowFrame>

      <section className="mt-14 space-y-5" aria-label={t(locale, "recruiter.topProof")}>
        {tracks.map((track) => (
          <article key={track.id} id={track.id} className="panel-card scroll-mt-24 p-6 sm:p-8">
            <div className="grid gap-5 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <div className="window-frame inline-flex h-10 w-10 items-center justify-center rounded-xl p-[2px] text-accent">
                  <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-panel">
                    <track.icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold tracking-tight text-ink">
                  {track.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">{track.summary}</p>
              </div>
              <div className="rounded-xl border border-line bg-paper/60 p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                  {t(locale, "recruiter.topProof")}
                </p>
                <p className="mt-3 text-base leading-8 text-ink/90">{track.proof}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-14" aria-labelledby="recruiter-work">
        <h2 id="recruiter-work" className="heading-gradient font-serif text-3xl font-extrabold tracking-tight">
          {isEs ? "Proyectos para revisar" : "Projects worth a look"}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {topProjects.map((project) => (
            <WindowFrame
              key={project.slug}
              title={`${project.slug}.case`}
              titleBar="subtle"
              interactive
              bodyClassName="flex h-full flex-col p-5"
            >
              <h3 className="font-serif text-xl font-bold leading-tight text-ink">
                <Link href={localizedPath(locale, "project", { slug: project.slug })} className="transition hover:text-accent">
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
            </WindowFrame>
          ))}
        </div>
      </section>

      <section id="downloads" className="mt-14 scroll-mt-24" aria-labelledby="downloads-heading">
        <WindowFrame title="downloads" bodyClassName="p-6 sm:p-10">
          <h2 id="downloads-heading" className="heading-gradient font-serif text-3xl font-extrabold tracking-tight">
            {t(locale, "recruiter.downloads")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{t(locale, "recruiter.downloadsNote")}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href="/api/resume/en"
              className="button-outline flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold"
            >
              <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {t(locale, "recruiter.downloadPdfEn")}
            </a>
            <a
              href="/api/resume/es"
              className="button-outline flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold"
            >
              <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {t(locale, "recruiter.downloadPdfEs")}
            </a>
            <a
              href="/api/skills/export?locale=en"
              className="button-outline flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold"
            >
              <Table2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {t(locale, "recruiter.downloadCsv")}
            </a>
            <a
              href="/api/skills/export?locale=es"
              className="button-outline flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold"
            >
              <Table2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {t(locale, "recruiter.downloadCsvEs")}
            </a>
          </div>
        </WindowFrame>
      </section>

      <section className="mt-14" aria-labelledby="recruiter-contact">
        <WindowFrame title="contact">
          <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2 id="recruiter-contact" className="heading-gradient font-serif text-3xl font-extrabold tracking-tight">
                {t(locale, "recruiter.contactTitle")}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{t(locale, "recruiter.contactText")}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`mailto:${profile.email}`}
                className="button-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold"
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
                className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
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
                className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                data-track="outbound_click"
                data-track-label="recruiter one4.dev"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                {t(locale, "recruiter.siteCta")}
              </a>
            </div>
          </div>
        </WindowFrame>
      </section>

      <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">{t(locale, "recruiter.privacyNote")}</p>
      <p className="mt-2 text-xs text-muted">{t(locale, "recruiter.noindexNote")}</p>
    </>
  );
}
