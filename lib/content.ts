import { createHash } from "node:crypto";
import { prisma } from "@/lib/prisma";
import {
  localizedPath,
  type Locale,
} from "@/lib/i18n";
import {
  education as educationSeed,
  awards as awardsSeed,
  experiments as experimentsSeed,
  experiences as experiencesSeed,
  heroDefaults,
  profile as profileSeed,
  skills as skillsSeed,
} from "@/content/resume";
import { projects as projectsSeed } from "@/content/projects";
import { posts as postsSeed } from "@/content/posts";
import type { ProjectSeed, PostSeed } from "@/content/types";

export interface ProjectView {
  slug: string;
  featured: boolean;
  sortOrder: number;
  status: string;
  demoType: string | null;
  demoUrl: string | null;
  demoOrigin: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
  liveUrlStatus: string | null;
  title: string;
  tagline: string;
  problem: string;
  constraints: string;
  role: string;
  actions: string;
  outcome: string;
  stack: string[];
  seoTitle: string;
  seoDescription: string;
  github: {
    fullName: string;
    description: string | null;
    stars: number;
    archived: boolean;
    lastPushedAt: string | null;
    url: string;
  } | null;
}

export interface PostView {
  slug: string;
  publishedAt: string;
  tags: string[];
  title: string;
  excerpt: string;
  bodyMdx: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ProfileView {
  name: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  website: string;
  headline: string;
  summary: string;
  availability: string;
  aiSummary: string;
}

export interface ExperienceView {
  id: string;
  key: string;
  company: string;
  location: string | null;
  startDate: string;
  endDate: string | null;
  current: boolean;
  role: string;
  summary: string;
  highlights: string[];
}

export interface EvidenceView {
  label: string;
  detail: string;
  href: string | null;
}

export interface SkillView {
  key: string;
  category: string;
  name: string;
  description: string;
  evidence: EvidenceView[];
}

export interface HeroView {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ActiveExperimentConfig {
  key: string;
  locale: Locale;
  status: string;
  variants: { key: string; weight: number; isControl: boolean }[];
}

function cleanSlug(value: string) {
  return value.trim().toLowerCase();
}

function mapProjectSeed(project: ProjectSeed, locale: Locale): ProjectView | null {
  if (project.status !== "published") return null;
  const tr = project.translations[locale];
  if (!tr?.published) return null;
  return {
    slug: project.slug,
    featured: project.featured,
    sortOrder: project.sortOrder,
    status: project.status,
    demoType: project.demoType,
    demoUrl: project.demoUrl,
    demoOrigin: project.demoOrigin,
    repoUrl: project.repoUrl,
    liveUrl: project.liveUrl,
    liveUrlStatus: project.liveUrlStatus,
    title: tr.title,
    tagline: tr.tagline,
    problem: tr.problem,
    constraints: tr.constraints,
    role: tr.role,
    actions: tr.actions,
    outcome: tr.outcome,
    stack: tr.stack,
    seoTitle: tr.seoTitle,
    seoDescription: tr.seoDescription,
    github: project.githubRepoFullName
      ? {
          fullName: project.githubRepoFullName,
          description: project.translations.en.tagline,
          stars: 0,
          archived: false,
          lastPushedAt: null,
          url: `https://github.com/${project.githubRepoFullName}`,
        }
      : null,
  };
}

function mapProjectRow(row: {
  slug: string;
  featured: boolean;
  sortOrder: number;
  status: string;
  demoType: string | null;
  demoUrl: string | null;
  demoOrigin: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
  liveUrlStatus: string | null;
  translations: {
    title: string;
    tagline: string;
    problem: string;
    constraints: string;
    role: string;
    actions: string;
    outcome: string;
    stack: string[];
    seoTitle: string | null;
    seoDescription: string | null;
    published: boolean;
  }[];
  githubRepo: {
    fullName: string;
    description: string | null;
    stars: number;
    archived: boolean;
    lastPushedAt: Date | null;
  } | null;
}): ProjectView | null {
  if (row.status !== "published") return null;
  const tr = row.translations[0];
  if (!tr?.published) return null;
  return {
    slug: row.slug,
    featured: row.featured,
    sortOrder: row.sortOrder,
    status: row.status,
    demoType: row.demoType,
    demoUrl: row.demoUrl,
    demoOrigin: row.demoOrigin,
    repoUrl: row.repoUrl,
    liveUrl: row.liveUrl,
    liveUrlStatus: row.liveUrlStatus,
    title: tr.title,
    tagline: tr.tagline,
    problem: tr.problem,
    constraints: tr.constraints,
    role: tr.role,
    actions: tr.actions,
    outcome: tr.outcome,
    stack: tr.stack,
    seoTitle: tr.seoTitle ?? tr.title,
    seoDescription: tr.seoDescription ?? tr.tagline,
    github: row.githubRepo
      ? {
          fullName: row.githubRepo.fullName,
          description: row.githubRepo.description,
          stars: row.githubRepo.stars,
          archived: row.githubRepo.archived,
          lastPushedAt: row.githubRepo.lastPushedAt?.toISOString() ?? null,
          url: `https://github.com/${row.githubRepo.fullName}`,
        }
      : null,
  };
}

export async function getProjects(locale: Locale): Promise<ProjectView[]> {
  if (prisma) {
    try {
      const rows = await prisma.project.findMany({
        where: {
          status: "published",
          translations: { some: { locale, published: true } },
        },
        include: {
          translations: { where: { locale, published: true }, take: 1 },
          githubRepo: true,
        },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      });
      return rows
        .map((row) => mapProjectRow(row))
        .filter((value): value is ProjectView => Boolean(value));
    } catch (error) {
      console.error("getProjects fallback:", error);
    }
  }
  return projectsSeed
    .map((project) => mapProjectSeed(project, locale))
    .filter((value): value is ProjectView => Boolean(value))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getProject(
  slug: string,
  locale: Locale,
): Promise<ProjectView | null> {
  const normalized = cleanSlug(slug);
  if (prisma) {
    try {
      const row = await prisma.project.findUnique({
        where: { slug: normalized },
        include: {
          translations: { where: { locale, published: true }, take: 1 },
          githubRepo: true,
        },
      });
      if (!row) return null;
      return mapProjectRow(row);
    } catch (error) {
      console.error("getProject fallback:", error);
    }
  }
  const seed = projectsSeed.find((project) => project.slug === normalized);
  return seed ? mapProjectSeed(seed, locale) : null;
}

function mapPostSeed(post: PostSeed, locale: Locale): PostView | null {
  if (post.status !== "published") return null;
  const tr = post.translations[locale];
  if (!tr?.published) return null;
  return {
    slug: post.slug,
    publishedAt: post.publishedAt,
    tags: post.tags,
    title: tr.title,
    excerpt: tr.excerpt,
    bodyMdx: tr.bodyMdx,
    seoTitle: tr.seoTitle,
    seoDescription: tr.seoDescription,
  };
}

export async function getPosts(locale: Locale): Promise<PostView[]> {
  if (prisma) {
    try {
      const rows = await prisma.post.findMany({
        where: {
          status: "published",
          translations: { some: { locale, published: true } },
        },
        include: { translations: { where: { locale, published: true }, take: 1 } },
        orderBy: { publishedAt: "desc" },
      });
      return rows
        .map((row) => {
          const tr = row.translations[0];
          if (!tr) return null;
          return {
            slug: row.slug,
            publishedAt: (row.publishedAt ?? row.createdAt).toISOString(),
            tags: row.tags,
            title: tr.title,
            excerpt: tr.excerpt,
            bodyMdx: tr.bodyMdx,
            seoTitle: tr.seoTitle ?? tr.title,
            seoDescription: tr.seoDescription ?? tr.excerpt,
          } satisfies PostView;
        })
        .filter((value): value is PostView => Boolean(value));
    } catch (error) {
      console.error("getPosts fallback:", error);
    }
  }
  return postsSeed
    .map((post) => mapPostSeed(post, locale))
    .filter((value): value is PostView => Boolean(value))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export async function getPost(
  slug: string,
  locale: Locale,
): Promise<PostView | null> {
  const normalized = cleanSlug(slug);
  if (prisma) {
    try {
      const row = await prisma.post.findUnique({
        where: { slug: normalized },
        include: { translations: { where: { locale, published: true }, take: 1 } },
      });
      if (!row) return null;
      const tr = row.translations[0];
      if (!tr || row.status !== "published") return null;
      return {
        slug: row.slug,
        publishedAt: (row.publishedAt ?? row.createdAt).toISOString(),
        tags: row.tags,
        title: tr.title,
        excerpt: tr.excerpt,
        bodyMdx: tr.bodyMdx,
        seoTitle: tr.seoTitle ?? tr.title,
        seoDescription: tr.seoDescription ?? tr.excerpt,
      };
    } catch (error) {
      console.error("getPost fallback:", error);
    }
  }
  const seed = postsSeed.find((post) => post.slug === normalized);
  return seed ? mapPostSeed(seed, locale) : null;
}

export async function getProfile(locale: Locale): Promise<ProfileView> {
  if (prisma) {
    try {
      const row = await prisma.profile.findUnique({
        where: { id: "profile" },
        include: { translations: { where: { locale, published: true }, take: 1 } },
      });
      const tr = row?.translations[0];
      if (row && tr) {
        return {
          name: row.name,
          email: row.email,
          phone: row.phone ?? "",
          location: row.location,
          github: row.github,
          website: row.website,
          headline: tr.headline,
          summary: tr.summary,
          availability: tr.availability,
          aiSummary: tr.aiSummary,
        };
      }
    } catch (error) {
      console.error("getProfile fallback:", error);
    }
  }
  const tr = profileSeed.translations[locale];
  return {
    name: profileSeed.name,
    email: profileSeed.email,
    phone: profileSeed.phone,
    location: profileSeed.location,
    github: profileSeed.github,
    website: profileSeed.website,
    headline: tr.headline,
    summary: tr.summary,
    availability: tr.availability,
    aiSummary: tr.aiSummary,
  };
}

export async function getExperiences(locale: Locale): Promise<ExperienceView[]> {
  if (prisma) {
    try {
      const rows = await prisma.experience.findMany({
        where: { published: true, translations: { some: { locale } } },
        include: { translations: { where: { locale }, take: 1 } },
        orderBy: { sortOrder: "asc" },
      });
      return rows
        .map((row) => {
          const tr = row.translations[0];
          if (!tr) return null;
          return {
            id: row.key,
            key: row.key,
            company: row.company,
            location: row.location,
            startDate: row.startDate,
            endDate: row.endDate,
            current: row.current,
            role: tr.role,
            summary: tr.summary,
            highlights: tr.highlights,
          } satisfies ExperienceView;
        })
        .filter((value): value is ExperienceView => Boolean(value));
    } catch (error) {
      console.error("getExperiences fallback:", error);
    }
  }
  return experiencesSeed
    .filter((exp) => exp.published)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((exp) => {
      const tr = exp.translations[locale];
      return {
        id: exp.key,
        key: exp.key,
        company: exp.company,
        location: exp.location,
        startDate: exp.startDate,
        endDate: exp.endDate,
        current: exp.current,
        role: tr.role,
        summary: tr.summary,
        highlights: tr.highlights,
      };
    });
}

function mapSeedSkill(
  skill: (typeof skillsSeed)[number],
  locale: Locale,
  projectTitles: Map<string, string>,
  experienceLabels: Map<string, string>,
): SkillView {
  const tr = skill.translations[locale];
  return {
    key: skill.key,
    category: skill.category,
    name: tr.name,
    description: tr.description,
    evidence: skill.evidence.map((evidence) => {
      if (evidence.projectSlug) {
        const label = projectTitles.get(evidence.projectSlug) ?? evidence.projectSlug;
        return {
          label,
          detail: locale === "es" ? evidence.noteEs : evidence.noteEn,
          href: localizedPath(locale, "project", { slug: evidence.projectSlug }),
        };
      }
      if (evidence.experienceKey) {
        return {
          label:
            experienceLabels.get(evidence.experienceKey) ?? evidence.experienceKey,
          detail: locale === "es" ? evidence.noteEs : evidence.noteEn,
          href: `${localizedPath(locale, "resume")}#experience-${evidence.experienceKey}`,
        };
      }
      return {
        label: "",
        detail: locale === "es" ? evidence.noteEs : evidence.noteEn,
        href: null,
      };
    }),
  };
}

export async function getSkills(locale: Locale): Promise<SkillView[]> {
  if (prisma) {
    try {
      const [rows, expRows] = await Promise.all([
        prisma.skill.findMany({
          include: {
            translations: { where: { locale }, take: 1 },
            evidence: {
              orderBy: { sortOrder: "asc" },
              include: {
                project: {
                  include: { translations: { where: { locale }, take: 1 } },
                },
                experience: {
                  include: { translations: { where: { locale }, take: 1 } },
                },
              },
            },
          },
          orderBy: { sortOrder: "asc" },
        }),
        prisma.experience.findMany({
          include: { translations: { where: { locale }, take: 1 } },
        }),
      ]);
      const expLabel = new Map(
        expRows.map((exp) => [
          exp.id,
          exp.translations[0]?.role
            ? `${exp.translations[0].role} · ${exp.company}`
            : exp.company,
        ]),
      );
      const mapped = rows
        .map((row) => {
          const tr = row.translations[0];
          if (!tr) return null;
          return {
            key: row.key,
            category: row.category,
            name: tr.name,
            description: tr.description,
            evidence: row.evidence.map((item) => {
              if (item.project) {
                const title = item.project.translations[0]?.title ?? item.project.slug;
                return {
                  label: title,
                  detail: locale === "es" ? item.noteEs : item.noteEn,
                  href: localizedPath(locale, "project", { slug: item.project.slug }),
                };
              }
              if (item.experience) {
                return {
                  label: expLabel.get(item.experience.id) ?? item.experience.company,
                  detail: locale === "es" ? item.noteEs : item.noteEn,
                  href: `${localizedPath(locale, "resume")}#experience-${item.experience.key}`,
                };
              }
              return {
                label: "",
                detail: locale === "es" ? item.noteEs : item.noteEn,
                href: null,
              };
            }),
          } satisfies SkillView;
        })
        .filter((value): value is SkillView => Boolean(value));
      return mapped;
    } catch (error) {
      console.error("getSkills fallback:", error);
    }
  }
  const projectTitles = new Map<string, string>();
  for (const project of projectsSeed) {
    const tr = project.translations[locale];
    if (tr?.published) projectTitles.set(project.slug, tr.title);
  }
  const experienceLabels = new Map<string, string>();
  for (const exp of experiencesSeed) {
    const tr = exp.translations[locale];
    experienceLabels.set(exp.key, `${tr.role} · ${exp.company}`);
  }
  return skillsSeed
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((skill) => mapSeedSkill(skill, locale, projectTitles, experienceLabels));
}

export function getEducation(locale: Locale) {
  return educationSeed[locale];
}

export function getAwards(locale: Locale) {
  return awardsSeed[locale];
}

export async function getDefaultHero(locale: Locale): Promise<HeroView> {
  if (prisma) {
    try {
      const row = await prisma.heroDefault.findUnique({ where: { locale } });
      if (row) {
        return {
          headline: row.headline,
          subheadline: row.subheadline,
          ctaLabel: row.ctaLabel,
          ctaHref: localizedPath(locale, "projects"),
        };
      }
    } catch (error) {
      console.error("getDefaultHero fallback:", error);
    }
  }
  const seed = heroDefaults[locale];
  return {
    headline: seed.headline,
    subheadline: seed.subheadline,
    ctaLabel: seed.ctaLabel,
    ctaHref: localizedPath(locale, "projects"),
  };
}

export async function getHeroVariant(
  locale: Locale,
  experimentKey: string | null,
  variantKey: string | null,
): Promise<HeroView> {
  if (experimentKey && variantKey) {
    if (prisma) {
      try {
        const variant = await prisma.heroVariant.findFirst({
          where: {
            key: variantKey,
            experiment: { key: experimentKey, locale },
          },
        });
        if (variant) {
          return {
            headline: variant.headline,
            subheadline: variant.subheadline,
            ctaLabel: variant.ctaLabel,
            ctaHref: localizedPath(locale, "projects"),
          };
        }
      } catch (error) {
        console.error("getHeroVariant fallback:", error);
      }
    }
    const seed = experimentsSeed.find(
      (exp) => exp.key === experimentKey && exp.locale === locale,
    );
    const variant = seed?.variants.find((item) => item.key === variantKey);
    if (variant) {
      return {
        headline: variant.headline,
        subheadline: variant.subheadline,
        ctaLabel: variant.ctaLabel,
        ctaHref: localizedPath(locale, "projects"),
      };
    }
  }
  return getDefaultHero(locale);
}

export async function getActiveExperimentConfig(
  locale: Locale,
): Promise<ActiveExperimentConfig | null> {
  if (prisma) {
    try {
      const row = await prisma.experiment.findFirst({
        where: { locale, status: "active" },
        include: { variants: true },
        orderBy: { updatedAt: "desc" },
      });
      if (row && row.variants.length > 0) {
        return {
          key: row.key,
          locale,
          status: row.status,
          variants: row.variants.map((variant) => ({
            key: variant.key,
            weight: variant.weight,
            isControl: variant.isControl,
          })),
        };
      }
      return null;
    } catch (error) {
      console.error("getActiveExperimentConfig fallback:", error);
    }
  }
  const seed = experimentsSeed.find(
    (exp) => exp.locale === locale && exp.status === "active",
  );
  if (!seed) return null;
  return {
    key: seed.key,
    locale: seed.locale,
    status: seed.status,
    variants: seed.variants.map((variant) => ({
      key: variant.key,
      weight: variant.weight,
      isControl: variant.isControl,
    })),
  };
}

export async function getActiveExperimentFull(locale: Locale) {
  if (prisma) {
    try {
      return await prisma.experiment.findFirst({
        where: { locale, status: "active" },
        include: { variants: true },
        orderBy: { updatedAt: "desc" },
      });
    } catch (error) {
      console.error("getActiveExperimentFull fallback:", error);
    }
  }
  return null;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function getRecruiterLinkByToken(token: string) {
  if (!prisma) return null;
  try {
    return await prisma.recruiterLink.findUnique({
      where: { tokenHash: hashToken(token) },
    });
  } catch (error) {
    console.error("getRecruiterLinkByToken:", error);
    return null;
  }
}
