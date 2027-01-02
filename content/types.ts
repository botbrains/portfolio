export type Locale = "en" | "es";

export const LOCALES: Locale[] = ["en", "es"];
export const DEFAULT_LOCALE: Locale = "en";

export interface Localized<T> {
  en: T;
  es: T;
}

export interface ProjectTranslationSeed {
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
  published: boolean;
}

export interface ProjectSeed {
  slug: string;
  status: "draft" | "published";
  featured: boolean;
  sortOrder: number;
  demoType: "iframe" | "video" | "gallery" | "link" | null;
  demoUrl: string | null;
  demoPosterUrl: string | null;
  demoOrigin: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
  liveUrlStatus: "ok" | "broken" | "unverified" | "archived" | null;
  githubRepoFullName: string | null;
  translations: Localized<ProjectTranslationSeed>;
}

export interface PostTranslationSeed {
  title: string;
  excerpt: string;
  bodyMdx: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
}

export interface PostSeed {
  slug: string;
  status: "draft" | "published";
  publishedAt: string;
  coverImageUrl: string | null;
  tags: string[];
  translations: Localized<PostTranslationSeed>;
}

export interface ExperienceTranslationSeed {
  role: string;
  summary: string;
  highlights: string[];
}

export interface ExperienceSeed {
  key: string;
  company: string;
  location: string | null;
  startDate: string;
  endDate: string | null;
  current: boolean;
  sortOrder: number;
  published: boolean;
  translations: Localized<ExperienceTranslationSeed>;
}

export interface SkillEvidenceSeed {
  experienceKey?: string;
  projectSlug?: string;
  noteEn: string;
  noteEs: string;
}

export interface SkillTranslationSeed {
  name: string;
  description: string;
}

export interface SkillSeed {
  key: string;
  category: string;
  sortOrder: number;
  translations: Localized<SkillTranslationSeed>;
  evidence: SkillEvidenceSeed[];
}

export interface ProfileTranslationSeed {
  headline: string;
  summary: string;
  availability: string;
  aiSummary: string;
  published: boolean;
}

export interface ProfileSeed {
  name: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  website: string;
  translations: Localized<ProfileTranslationSeed>;
}

export interface HeroSeed {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroVariantSeed {
  key: string;
  name: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  weight: number;
  isControl: boolean;
}

export interface ExperimentSeed {
  key: string;
  locale: Locale;
  status: "draft" | "active" | "paused" | "completed";
  metric: string;
  startedAt: string | null;
  minVisitors: number;
  minDays: number;
  variants: HeroVariantSeed[];
}
