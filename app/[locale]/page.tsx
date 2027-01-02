import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Code2,
  Download,
  ExternalLink,
  Mail,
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
import { WindowFrame } from "@/components/window-frame";
import { WavyDivider } from "@/components/wavy-divider";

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
      ? "Donovan Roberts — Especialista en soporte técnico que construye software"
      : "Donovan Roberts — Technical Support Specialist who builds software";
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
  const featured = projects.filter((project) => project.featured).slice(0, 3);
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

      <div className="relative">
        <div
          aria-hidden
          className="dot-field pointer-events-none absolute -inset-x-5 -top-8 -z-10 h-[26rem] opacity-50"
          style={{
            maskImage: "radial-gradient(ellipse at top, black, transparent 72%)",
            WebkitMaskImage: "radial-gradient(ellipse at top, black, transparent 72%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] opacity-20 blur-3xl"
          style={{ backgroundImage: "var(--brand-gradient)" }}
        />

        <WindowFrame title="donovan.roberts / overview">
          <div className="relative px-5 py-7 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
            <div className="relative grid gap-8 lg:grid-cols-[1.45fr_0.8fr] lg:items-end">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  {t(locale, "home.eyebrow")}
                </p>
                <h1 className="heading-gradient mt-4 max-w-4xl font-serif text-4xl font-extrabold leading-[0.96] tracking-[-0.04em] sm:text-5xl lg:text-[4.1rem]">
                  {hero.headline}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                  {hero.subheadline}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={hero.ctaHref}
                    className="button-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    data-track="hero_cta_click"
                    data-track-label={variantKey ?? "default"}
                  >
                    {hero.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <a
                    href={resumeHref}
                    className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    data-track="resume_download"
                    data-track-label="hero resume"
                  >
                    <Download className="h-4 w-4" aria-hidden />
                    {t(locale, "home.resumeCta")}
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    data-track="contact_click"
                    data-track-label="hero contact"
                  >
                    <Mail className="h-4 w-4" aria-hidden />
                    {t(locale, "home.contactCta")}
                  </a>
                </div>
                <Link
                  href={recruiterHref}
                  className="nav-link mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-muted"
                  data-track="role_track_click"
                  data-track-label="hero recruiter"
                >
                  {t(locale, "home.recruiterLink")}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>

              <WindowFrame
                title="profile.json"
                titleBar="subtle"
                bodyClassName="p-5 backdrop-blur"
              >
                <div className="flex items-center gap-3">
                  <span className="window-frame shrink-0 rounded-xl p-[2px]">
                    <Image
                      src="/images/botbrains.png"
                      alt="BotBrains mark"
                      width={48}
                      height={48}
                      className="h-11 w-11 rounded-[9px] object-cover"
                    />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {isEs ? "Perfil" : "Profile"}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-5 text-ink">{profile.headline}</p>
                  </div>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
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
                </dl>
                <div className="mt-4 flex gap-3 border-t border-line pt-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link inline-flex items-center gap-1.5 text-xs font-semibold text-ink"
                    data-track="outbound_click"
                    data-track-label="profile github"
                  >
                    GitHub <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link inline-flex items-center gap-1.5 text-xs font-semibold text-ink"
                    data-track="outbound_click"
                    data-track-label="profile one4.dev"
                  >
                    one4.dev <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                </div>
              </WindowFrame>
            </div>
          </div>
        </WindowFrame>

        <div className="mt-4 flex justify-center">
          <a
            href="#proof-heading"
            aria-label={isEs ? "Ir a la evidencia" : "Go to proof"}
            className="group inline-flex flex-col items-center gap-1.5 text-accent"
          >
            <span
              aria-hidden
              className="h-8 w-[2px]"
              style={{
                backgroundImage: "var(--brand-gradient)",
                maskImage: "repeating-linear-gradient(to bottom, black 0 4px, transparent 4px 8px)",
                WebkitMaskImage: "repeating-linear-gradient(to bottom, black 0 4px, transparent 4px 8px)",
              }}
            />
            <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>

      <section className="mt-16" aria-labelledby="proof-heading">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
            {t(locale, "home.trackProof")}
          </p>
          <h2 id="proof-heading" className="heading-gradient mt-2 font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t(locale, "home.proofTitle")}
          </h2>
          <WavyDivider className="mx-auto mt-4 max-w-xs opacity-80" />
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: t(locale, "home.proof1Title"), text: t(locale, "home.proof1Text") },
            { icon: Code2, title: t(locale, "home.proof2Title"), text: t(locale, "home.proof2Text") },
            { icon: Wrench, title: t(locale, "home.proof3Title"), text: t(locale, "home.proof3Text") },
          ].map((item, index) => (
            <WindowFrame
              key={item.title}
              title={`proof_${String(index + 1).padStart(2, "0")}.log`}
              titleBar="subtle"
              interactive
              bodyClassName="flex h-full flex-col p-5"
            >
              <span className="window-frame inline-flex h-10 w-10 self-start rounded-lg p-[2px]">
                <span className="flex h-full w-full items-center justify-center rounded-[6px] bg-panel">
                  <item.icon className="h-4 w-4 text-accent" aria-hidden />
                </span>
              </span>
              <h3 className="mt-4 font-serif text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </WindowFrame>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="how-heading">
        <WindowFrame
          title="how-i-work.md"
          bodyClassName="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.7fr_1.3fr]"
        >
          <div>
            <span className="window-frame inline-flex rounded-xl p-[2px]">
              <Image
                src="/images/botbrains.png"
                alt="BotBrains mark"
                width={64}
                height={64}
                className="h-16 w-16 rounded-[10px] object-cover"
              />
            </span>
            <h2 id="how-heading" className="heading-gradient mt-4 font-serif text-3xl font-extrabold tracking-tight text-ink">
              {t(locale, "home.howIWorkTitle")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{t(locale, "home.howIWorkIntro")}</p>
          </div>
          <div>
            <ol className="space-y-4">
              {[t(locale, "home.howIWork1"), t(locale, "home.howIWork2"), t(locale, "home.howIWork3")].map((line, index) => (
                <li key={line} className="flex gap-4 border-t border-line pt-4 first:border-t-0 first:pt-0">
                  <span className="heading-gradient font-mono text-xs font-bold" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base leading-7 text-ink/90">{line}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-xl border border-line bg-paper/60 p-4 text-sm leading-6 text-muted">
              {profile.availability}
            </p>
          </div>
        </WindowFrame>
      </section>

      <section className="mt-20" aria-labelledby="work-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="work-heading" className="heading-gradient font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t(locale, "home.selectedWork")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-muted">
            {t(locale, "home.selectedWorkIntro")}
          </p>
          <WavyDivider className="mx-auto mt-4 max-w-xs opacity-80" />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} featured />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href={localizedPath(locale, "projects")}
            className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            {t(locale, "home.allProjects")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="experience-heading">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
            {isEs ? "trayectoria" : "experience"}
          </p>
          <h2 id="experience-heading" className="heading-gradient mt-2 font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t(locale, "home.experience")}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">{t(locale, "home.experienceIntro")}</p>
          <Link
            href={localizedPath(locale, "resume")}
            className="nav-link mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent"
          >
            {t(locale, "resume.title")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <WindowFrame title="experience.log" titleBar="subtle" bodyClassName="p-5 sm:p-6">
          <ExperienceList experiences={experiences} locale={locale} limit={4} />
        </WindowFrame>
      </section>

      <section className="mt-20" aria-labelledby="writing-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
              {isEs ? "escritos" : "writing"}
            </p>
            <h2 id="writing-heading" className="heading-gradient mt-2 font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t(locale, "home.latestWriting")}
            </h2>
          </div>
          <Link
            href={localizedPath(locale, "blog")}
            className="nav-link inline-flex items-center gap-1.5 text-sm font-bold text-accent"
          >
            {t(locale, "home.allWriting")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {posts.slice(0, 2).map((post) => (
            <WindowFrame
              key={post.slug}
              title={`${post.slug}.mdx`}
              titleBar="subtle"
              interactive
              bodyClassName="flex h-full flex-col p-5"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                {post.tags.join(" · ")}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-bold leading-tight text-ink">
                <Link href={localizedPath(locale, "post", { slug: post.slug })} className="hover:text-accent">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{post.excerpt}</p>
              <Link
                href={localizedPath(locale, "post", { slug: post.slug })}
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-accent"
              >
                {t(locale, "blog.read")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </WindowFrame>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="recruiter-heading">
        <WindowFrame title="recruiter.view">
          <div className="relative overflow-hidden p-8 sm:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <h2 id="recruiter-heading" className="heading-gradient font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t(locale, "home.recruiterTitle")}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                  {t(locale, "home.recruiterText")}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link
                  href={recruiterHref}
                  className="button-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold"
                  data-track="role_track_click"
                  data-track-label="recruiter banner"
                >
                  {t(locale, "home.recruiterCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href={resumeHref}
                  className="button-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  {t(locale, "home.resumeCta")}
                </a>
              </div>
            </div>
          </div>
        </WindowFrame>
      </section>
    </PageShell>
  );
}
