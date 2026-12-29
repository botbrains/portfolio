import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import {
  ArrowRight,
  Award,
  Bot,
  Download,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { Locale } from "@/content/types";
import {
  getDefaultHero,
  getExperiences,
  getHeroVariant,
  getPosts,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/content";
import { localizedPath, t, isLocale } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";
import { PageShell } from "@/components/page-shell";
import { ProjectCard } from "@/components/project-card";
import { ExperienceList } from "@/components/experience-list";
import { JsonLd } from "@/components/json-ld";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const profile = await getProfile(locale);
  const title =
    locale === "es"
      ? "Donovan Roberts — Soporte técnico, servicio de campo y desarrollo"
      : "Donovan Roberts — Technical Support, Field Service & Software Developer";
  const description = profile.summary.slice(0, 180);
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(locale, "home"),
    openGraph: {
      title,
      description,
      url: siteUrl(),
      type: "profile",
      images: [{ url: ogImageUrl({ title: "Donovan Roberts", subtitle: profile.headline, locale }), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  if (!isLocale(raw)) return null;
  const headerStore = await headers();
  const experimentKey = headerStore.get("x-hero-experiment");
  const variantKey = headerStore.get("x-hero-variant");

  const [heroFallback, profile, projects, experiences, posts, skills] = await Promise.all([
    getDefaultHero(locale),
    getProfile(locale),
    getProjects(locale),
    getExperiences(locale),
    getPosts(locale),
    getSkills(locale),
  ]);
  const hero =
    experimentKey && variantKey
      ? await getHeroVariant(locale, experimentKey, variantKey)
      : heroFallback;
  const featured = projects.filter((project) => project.featured).slice(0, 4);
  const resumeHref = `/api/resume/${locale}`;
  const recruiterHref = localizedPath(locale, "recruiter");
  const isEs = locale === "es";

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl(),
    jobTitle: profile.headline,
    address: { "@type": "PostalAddress", addressLocality: "Louisville", addressRegion: "KY", addressCountry: "US" },
    sameAs: [profile.github, profile.website],
    knowsAbout: skills.slice(0, 12).map((skill) => skill.name),
    description: profile.summary,
  };

  return (
    <PageShell
      locale={locale}
      path={localizedPath(locale, "home")}
      experimentKey={experimentKey}
      variantKey={variantKey}
    >
      <JsonLd data={personLd} />

      <section className="relative overflow-hidden rounded-[2rem] border border-line bg-panel px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />
        <div className="relative grid gap-12 lg:grid-cols-[1.45fr_0.8fr] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              {t(locale, "home.eyebrow")}
            </p>
            <h1 className="mt-5 max-w-4xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {hero.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={hero.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                data-track="hero_cta_click"
                data-track-label={variantKey ?? "default"}
              >
                {hero.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href={recruiterHref}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                data-track="role_track_click"
                data-track-label="hero recruiter"
              >
                {t(locale, "home.secondaryCta")}
              </Link>
              <a
                href={resumeHref}
                className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-semibold text-muted underline decoration-line underline-offset-4 transition hover:text-ink"
              >
                <Download className="h-4 w-4" aria-hidden />
                {t(locale, "home.resumeCta")}
              </a>
            </div>
            <p className="mt-5 max-w-xl text-xs leading-5 text-muted">
              {t(locale, "home.experimentNote")}{" "}
              <Link href={localizedPath(locale, "privacy")} className="underline underline-offset-2 hover:text-ink">
                {t(locale, "privacy.title")}
              </Link>
            </p>
          </div>

          <aside className="rounded-3xl border border-line bg-paper/80 p-5 backdrop-blur">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {isEs ? "Perfil" : "Profile"}
            </p>
            <p className="mt-3 text-sm font-semibold leading-6 text-ink">{profile.headline}</p>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <dt className="sr-only">{isEs ? "Ubicación" : "Location"}</dt>
                  <dd className="text-ink/85">{profile.location}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <dt className="sr-only">{isEs ? "Reconocimiento" : "Recognition"}</dt>
                  <dd className="text-ink/85">
                    {isEs
                      ? "Top Metrics Award de Control de Calidad, Cengage Group"
                      : "Top Metrics Award for Quality Assurance, Cengage Group"}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <dt className="sr-only">{isEs ? "Experiencia" : "Experience"}</dt>
                  <dd className="text-ink/85">
                    {isEs ? "Más de 3 años de soporte empresarial" : "3+ years of enterprise technical support"}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Bot className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <dt className="sr-only">AI</dt>
                  <dd className="text-ink/85">
                    {isEs ? "Entrenamiento de agentes de uso de computadora" : "Computer-use agent training"}
                  </dd>
                </div>
              </div>
            </dl>
            <div className="mt-5 flex gap-2 border-t border-line pt-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline decoration-line underline-offset-4 hover:text-accent"
                data-track="outbound_click"
                data-track-label="profile github"
              >
                GitHub <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline decoration-line underline-offset-4 hover:text-accent"
                data-track="outbound_click"
                data-track-label="profile one4.dev"
              >
                one4.dev <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="proof-heading">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {t(locale, "home.trackProof")}
          </p>
          <h2 id="proof-heading" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t(locale, "home.proofTitle")}
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: t(locale, "home.proof1Title"), text: t(locale, "home.proof1Text") },
            { icon: Wrench, title: t(locale, "home.proof2Title"), text: t(locale, "home.proof2Text") },
            { icon: Award, title: t(locale, "home.proof3Title"), text: t(locale, "home.proof3Text") },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-line bg-panel p-6">
              <item.icon className="h-5 w-5 text-accent" aria-hidden />
              <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24" aria-labelledby="work-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="work-heading" className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t(locale, "home.selectedWork")}
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">{t(locale, "home.selectedWorkIntro")}</p>
          </div>
          <Link
            href={localizedPath(locale, "projects")}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent underline-offset-4 hover:underline"
          >
            {t(locale, "home.allProjects")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} featured />
          ))}
        </div>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="experience-heading">
        <div>
          <h2 id="experience-heading" className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t(locale, "home.experience")}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">{t(locale, "home.experienceIntro")}</p>
          <Link
            href={localizedPath(locale, "resume")}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent underline-offset-4 hover:underline"
          >
            {t(locale, "resume.title")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ExperienceList experiences={experiences} locale={locale} limit={4} />
      </section>

      <section className="mt-24 rounded-[2rem] border border-accent/30 bg-accent/5 p-6 sm:p-10" aria-labelledby="ai-heading">
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-ink">
              <Bot className="h-5 w-5" aria-hidden />
            </div>
            <h2 id="ai-heading" className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink">
              {t(locale, "home.aiTraining")}
            </h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {t(locale, "home.aiTrainingNote")}
            </p>
          </div>
          <div>
            <p className="text-base leading-8 text-ink/90">{profile.aiSummary}</p>
            <p className="mt-4 text-sm leading-6 text-muted">{profile.availability}</p>
          </div>
        </div>
      </section>

      <section className="mt-24" aria-labelledby="writing-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="writing-heading" className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t(locale, "home.latestWriting")}
          </h2>
          <Link
            href={localizedPath(locale, "blog")}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent underline-offset-4 hover:underline"
          >
            {t(locale, "home.allWriting")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {posts.slice(0, 2).map((post) => (
            <article key={post.slug} className="rounded-3xl border border-line bg-panel p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {post.tags.join(" · ")}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-ink">
                <Link href={localizedPath(locale, "post", { slug: post.slug })} className="hover:text-accent">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-24 rounded-[2rem] border border-line bg-ink p-8 text-paper sm:p-12">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {t(locale, "home.recruiterTitle")}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-paper/70">
              {t(locale, "home.recruiterText")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href={recruiterHref}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink transition hover:opacity-90"
              data-track="role_track_click"
              data-track-label="recruiter banner"
            >
              {t(locale, "home.recruiterCta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={resumeHref}
              className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent"
            >
              <Download className="h-4 w-4" aria-hidden />
              {t(locale, "home.resumeCta")}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
