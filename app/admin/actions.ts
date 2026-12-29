"use server";

import { createHash, randomBytes } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/authz";
import { checkFrameHeaders, isAllowedDemoUrl } from "@/lib/demo";
import { addGithubRepo, syncSelectedRepos } from "@/lib/github-sync";
import { localizedPath } from "@/lib/i18n";
import { siteUrl } from "@/lib/utils";

function requireDb() {
  if (!prisma) throw new Error("Database is not configured.");
  return prisma;
}

function str(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function optionalStr(formData: FormData, key: string): string | null {
  const value = str(formData, key);
  return value ? value : null;
}

function bool(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function int(formData: FormData, key: string, fallback: number): number {
  const value = Number.parseInt(str(formData, key), 10);
  return Number.isFinite(value) ? value : fallback;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function cleanStack(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 30);
}

function revalidateAll() {
  revalidatePath("/", "layout");
}

async function audit(action: string, entity: string, entityId?: string | null, details?: unknown) {
  const admin = await requireAdmin();
  if (!prisma) return;
  try {
    await prisma.auditLog.create({
      data: {
        actor: admin.login || admin.githubId,
        action,
        entity,
        entityId: entityId ?? null,
        details: (details ?? undefined) as Prisma.InputJsonValue | undefined,
      },
    });
  } catch (error) {
    console.error("audit:", error);
  }
}

function assertLocalePublishable(
  localeLabel: string,
  values: Record<string, string>,
  published: boolean,
) {
  if (!published) return;
  const missing = Object.entries(values)
    .filter(([, value]) => !value.trim())
    .map(([key]) => key);
  if (missing.length > 0) {
    throw new Error(
      `${localeLabel} is marked published but is missing: ${missing.join(", ")}.`,
    );
  }
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export async function saveProjectAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  const rawSlug = str(formData, "slug");
  const enTitle = str(formData, "en_title");
  const slug = rawSlug ? slugify(rawSlug) : slugify(enTitle);
  if (!slug) throw new Error("A slug or English title is required.");

  const status = str(formData, "status") === "published" ? "published" : "draft";
  const demoTypeRaw = str(formData, "demoType");
  const demoType = ["iframe", "video", "gallery", "link"].includes(demoTypeRaw)
    ? demoTypeRaw
    : null;
  const demoUrl = optionalStr(formData, "demoUrl");
  let demoOrigin: string | null = null;
  if (demoType === "iframe" && demoUrl) {
    if (!isAllowedDemoUrl(demoUrl)) {
      throw new Error(
        "Iframe demos must use an allowlisted https origin (currently https://one4.dev).",
      );
    }
    demoOrigin = new URL(demoUrl).origin;
    const check = await checkFrameHeaders(demoUrl);
    if (!check.ok) {
      throw new Error(`Embed check failed: ${check.reason}`);
    }
  }

  const translations = {
    en: {
      title: enTitle,
      tagline: str(formData, "en_tagline"),
      problem: str(formData, "en_problem"),
      constraints: str(formData, "en_constraints"),
      role: str(formData, "en_role"),
      actions: str(formData, "en_actions"),
      outcome: str(formData, "en_outcome"),
      stack: cleanStack(str(formData, "en_stack")),
      seoTitle: optionalStr(formData, "en_seoTitle"),
      seoDescription: optionalStr(formData, "en_seoDescription"),
      published: bool(formData, "en_published"),
    },
    es: {
      title: str(formData, "es_title"),
      tagline: str(formData, "es_tagline"),
      problem: str(formData, "es_problem"),
      constraints: str(formData, "es_constraints"),
      role: str(formData, "es_role"),
      actions: str(formData, "es_actions"),
      outcome: str(formData, "es_outcome"),
      stack: cleanStack(str(formData, "es_stack")),
      seoTitle: optionalStr(formData, "es_seoTitle"),
      seoDescription: optionalStr(formData, "es_seoDescription"),
      published: bool(formData, "es_published"),
    },
  };

  for (const locale of ["en", "es"] as const) {
    assertLocalePublishable(locale.toUpperCase(), {
      title: translations[locale].title,
      tagline: translations[locale].tagline,
      problem: translations[locale].problem,
      constraints: translations[locale].constraints,
      role: translations[locale].role,
      actions: translations[locale].actions,
      outcome: translations[locale].outcome,
    }, translations[locale].published);
  }

  const repoFullName = optionalStr(formData, "githubRepo");
  let githubRepoId: string | null = null;
  if (repoFullName) {
    const fullName = repoFullName
      .replace(/^https?:\/\/github\.com\//i, "")
      .replace(/\.git$/i, "")
      .replace(/^\/+|\/+$/g, "");
    if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(fullName)) {
      throw new Error("GitHub repository must use owner/repo format.");
    }
    const repo = await db.githubRepo.upsert({
      where: { fullName },
      create: { fullName, selected: false },
      update: { fullName },
    });
    githubRepoId = repo.id;
  }

  const projectData = {
    slug,
    status,
    featured: bool(formData, "featured"),
    sortOrder: int(formData, "sortOrder", 0),
    demoType,
    demoUrl,
    demoOrigin,
    repoUrl: optionalStr(formData, "repoUrl"),
    liveUrl: optionalStr(formData, "liveUrl"),
    liveUrlStatus: optionalStr(formData, "liveUrlStatus"),
    githubRepoId,
  };

  const project = id
    ? await db.project.update({ where: { id }, data: projectData })
    : await db.project.create({ data: projectData });

  for (const locale of ["en", "es"] as const) {
    const data = { ...translations[locale], locale };
    await db.projectTranslation.upsert({
      where: { projectId_locale: { projectId: project.id, locale } },
      create: { projectId: project.id, ...data },
      update: data,
    });
  }

  await audit(id ? "update" : "create", "project", project.id, { slug, status });
  revalidateAll();
  redirect(`/admin/projects/${project.id}?saved=1`);
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  if (!id) throw new Error("Missing project id.");
  await db.project.delete({ where: { id } });
  await audit("delete", "project", id);
  revalidateAll();
  redirect("/admin/projects?deleted=1");
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

export async function savePostAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  const enTitle = str(formData, "en_title");
  const slug = slugify(str(formData, "slug") || enTitle);
  if (!slug) throw new Error("A slug or English title is required.");
  const status = str(formData, "status") === "published" ? "published" : "draft";
  const tags = cleanStack(str(formData, "tags"));
  const publishedAtRaw = str(formData, "publishedAt");
  let publishedAt: Date | null = null;
  if (publishedAtRaw) {
    const parsed = new Date(publishedAtRaw);
    if (Number.isNaN(parsed.getTime())) throw new Error("Invalid published date.");
    publishedAt = parsed;
  } else if (status === "published") {
    publishedAt = new Date();
  }

  const translations = {
    en: {
      title: enTitle,
      excerpt: str(formData, "en_excerpt"),
      bodyMdx: str(formData, "en_bodyMdx"),
      seoTitle: optionalStr(formData, "en_seoTitle"),
      seoDescription: optionalStr(formData, "en_seoDescription"),
      published: bool(formData, "en_published"),
    },
    es: {
      title: str(formData, "es_title"),
      excerpt: str(formData, "es_excerpt"),
      bodyMdx: str(formData, "es_bodyMdx"),
      seoTitle: optionalStr(formData, "es_seoTitle"),
      seoDescription: optionalStr(formData, "es_seoDescription"),
      published: bool(formData, "es_published"),
    },
  };

  for (const locale of ["en", "es"] as const) {
    assertLocalePublishable(
      locale.toUpperCase(),
      {
        title: translations[locale].title,
        excerpt: translations[locale].excerpt,
        bodyMdx: translations[locale].bodyMdx,
      },
      translations[locale].published,
    );
  }

  const postData = {
    slug,
    status,
    tags,
    publishedAt,
    coverImageUrl: optionalStr(formData, "coverImageUrl"),
  };

  const post = id
    ? await db.post.update({ where: { id }, data: postData })
    : await db.post.create({ data: postData });

  for (const locale of ["en", "es"] as const) {
    const data = { ...translations[locale], locale };
    await db.postTranslation.upsert({
      where: { postId_locale: { postId: post.id, locale } },
      create: { postId: post.id, ...data },
      update: data,
    });
  }

  await audit(id ? "update" : "create", "post", post.id, { slug, status });
  revalidateAll();
  redirect(`/admin/posts/${post.id}?saved=1`);
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  if (!id) throw new Error("Missing post id.");
  await db.post.delete({ where: { id } });
  await audit("delete", "post", id);
  revalidateAll();
  redirect("/admin/posts?deleted=1");
}

// ---------------------------------------------------------------------------
// Resume and skills (structured JSON editor)
// ---------------------------------------------------------------------------

const localeText = z.string().trim();
const bilingualProfile = z.object({
  en: z.object({
    headline: localeText.min(1),
    summary: localeText.min(1),
    availability: localeText.min(1),
    aiSummary: localeText.min(1),
    published: z.boolean().default(true),
  }),
  es: z.object({
    headline: localeText.min(1),
    summary: localeText.min(1),
    availability: localeText.min(1),
    aiSummary: localeText.min(1),
    published: z.boolean().default(false),
  }),
});

const resumeSchema = z.object({
  profile: z.object({
    name: z.string().trim().min(1),
    email: z.string().trim().email(),
    phone: z.string().trim().optional().default(""),
    location: z.string().trim().min(1),
    github: z.string().trim().url(),
    website: z.string().trim().url(),
    translations: bilingualProfile,
  }),
  experiences: z.array(
    z.object({
      key: z.string().trim().min(1).regex(/^[a-z0-9-]+$/),
      company: z.string().trim().min(1),
      location: z.string().trim().nullable().optional(),
      startDate: z.string().trim().default(""),
      endDate: z.string().trim().nullable().optional(),
      current: z.boolean().default(false),
      sortOrder: z.number().int().default(0),
      published: z.boolean().default(true),
      translations: z.object({
        en: z.object({ role: localeText.min(1), summary: localeText.min(1), highlights: z.array(z.string()).default([]) }),
        es: z.object({ role: localeText.min(1), summary: localeText.min(1), highlights: z.array(z.string()).default([]) }),
      }),
    }),
  ),
  skills: z.array(
    z.object({
      key: z.string().trim().min(1).regex(/^[a-z0-9-]+$/),
      category: z.enum(["support", "systems", "tools", "development"]),
      sortOrder: z.number().int().default(0),
      translations: z.object({
        en: z.object({ name: localeText.min(1), description: localeText.min(1) }),
        es: z.object({ name: localeText.min(1), description: localeText.min(1) }),
      }),
      evidence: z
        .array(
          z.object({
            experienceKey: z.string().trim().optional(),
            projectSlug: z.string().trim().optional(),
            noteEn: localeText.min(1),
            noteEs: localeText.min(1),
          }),
        )
        .default([]),
    }),
  ),
});

export async function saveResumeJsonAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const raw = str(formData, "json");
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch {
    throw new Error("Resume JSON is not valid JSON.");
  }
  const parsed = resumeSchema.safeParse(parsedJson);
  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; "));
  }
  const data = parsed.data;
  const projectSlugs = new Set((await db.project.findMany({ select: { slug: true } })).map((p) => p.slug));
  const expKeys = new Set(data.experiences.map((exp) => exp.key));
  for (const skill of data.skills) {
    for (const evidence of skill.evidence) {
      if (!evidence.experienceKey && !evidence.projectSlug) {
        throw new Error(`Skill ${skill.key} has evidence without an experienceKey or projectSlug.`);
      }
      if (evidence.experienceKey && !expKeys.has(evidence.experienceKey)) {
        throw new Error(`Skill ${skill.key} references unknown experienceKey: ${evidence.experienceKey}`);
      }
      if (evidence.projectSlug && !projectSlugs.has(evidence.projectSlug)) {
        throw new Error(`Skill ${skill.key} references unknown projectSlug: ${evidence.projectSlug}`);
      }
    }
  }

  await db.$transaction(async (tx) => {
    await tx.skillEvidence.deleteMany({});
    await tx.skillTranslation.deleteMany({});
    await tx.skill.deleteMany({});
    await tx.experienceTranslation.deleteMany({});
    await tx.experience.deleteMany({});
    await tx.profile.upsert({
      where: { id: "profile" },
      create: {
        id: "profile",
        name: data.profile.name,
        email: data.profile.email,
        phone: data.profile.phone || null,
        location: data.profile.location,
        github: data.profile.github,
        website: data.profile.website,
      },
      update: {
        name: data.profile.name,
        email: data.profile.email,
        phone: data.profile.phone || null,
        location: data.profile.location,
        github: data.profile.github,
        website: data.profile.website,
      },
    });
    await tx.profileTranslation.deleteMany({ where: { profileId: "profile" } });
    for (const locale of ["en", "es"] as const) {
      await tx.profileTranslation.create({
        data: {
          profileId: "profile",
          locale,
          ...data.profile.translations[locale],
        },
      });
    }

    const expIdByKey = new Map<string, string>();
    for (const exp of data.experiences) {
      const created = await tx.experience.create({
        data: {
          key: exp.key,
          company: exp.company,
          location: exp.location ?? null,
          startDate: exp.startDate,
          endDate: exp.endDate ?? null,
          current: exp.current,
          sortOrder: exp.sortOrder,
          published: exp.published,
        },
      });
      expIdByKey.set(exp.key, created.id);
      for (const locale of ["en", "es"] as const) {
        await tx.experienceTranslation.create({
          data: { experienceId: created.id, locale, ...exp.translations[locale] },
        });
      }
    }

    const projects = await tx.project.findMany({ select: { id: true, slug: true } });
    const projectIdBySlug = new Map(projects.map((project) => [project.slug, project.id]));
    for (const skill of data.skills) {
      const created = await tx.skill.create({
        data: { key: skill.key, category: skill.category, sortOrder: skill.sortOrder },
      });
      for (const locale of ["en", "es"] as const) {
        await tx.skillTranslation.create({
          data: { skillId: created.id, locale, ...skill.translations[locale] },
        });
      }
      let order = 0;
      for (const evidence of skill.evidence) {
        await tx.skillEvidence.create({
          data: {
            skillId: created.id,
            experienceId: evidence.experienceKey ? expIdByKey.get(evidence.experienceKey) ?? null : null,
            projectId: evidence.projectSlug ? projectIdBySlug.get(evidence.projectSlug) ?? null : null,
            noteEn: evidence.noteEn,
            noteEs: evidence.noteEs,
            sortOrder: order,
          },
        });
        order += 1;
      }
    }
  });

  await audit("update", "resume", "profile");
  revalidateAll();
  redirect("/admin/resume?saved=1");
}

// ---------------------------------------------------------------------------
// Hero defaults and experiments
// ---------------------------------------------------------------------------

export async function saveHeroDefaultsAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  for (const locale of ["en", "es"] as const) {
    const headline = str(formData, `${locale}_headline`);
    const subheadline = str(formData, `${locale}_subheadline`);
    const ctaLabel = str(formData, `${locale}_ctaLabel`);
    if (!headline || !subheadline || !ctaLabel) {
      throw new Error(`Hero defaults for ${locale.toUpperCase()} need headline, subheadline, and CTA label.`);
    }
    await db.heroDefault.upsert({
      where: { locale },
      create: {
        locale,
        headline,
        subheadline,
        ctaLabel,
        ctaHref: localizedPath(locale, "projects"),
      },
      update: {
        headline,
        subheadline,
        ctaLabel,
        ctaHref: localizedPath(locale, "projects"),
      },
    });
  }
  await audit("update", "heroDefaults");
  revalidateAll();
  redirect("/admin/settings?saved=1");
}

export async function createExperimentAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const key = slugify(str(formData, "key"));
  if (!key) throw new Error("Experiment key is required.");
  const locale = str(formData, "locale") === "es" ? "es" : "en";
  const minVisitors = Math.max(1, int(formData, "minVisitors", 200));
  const minDays = Math.max(1, int(formData, "minDays", 14));
  const variantFields = {
    control: {
      headline: str(formData, "control_headline"),
      subheadline: str(formData, "control_subheadline"),
      ctaLabel: str(formData, "control_ctaLabel"),
    },
    challenger: {
      headline: str(formData, "challenger_headline"),
      subheadline: str(formData, "challenger_subheadline"),
      ctaLabel: str(formData, "challenger_ctaLabel"),
    },
  };
  for (const [name, value] of Object.entries(variantFields)) {
    if (!value.headline || !value.subheadline || !value.ctaLabel) {
      throw new Error(`The ${name} variant needs a headline, subheadline, and CTA label.`);
    }
  }
  const existing = await db.experiment.findUnique({ where: { key } });
  if (existing) throw new Error("An experiment with that key already exists.");
  await db.experiment.create({
    data: {
      key,
      locale,
      status: "draft",
      metric: "hero_cta_click",
      minVisitors,
      minDays,
      variants: {
        create: [
          { key: "control", name: "Control", ...variantFields.control, weight: 50, isControl: true },
          { key: "challenger", name: "Challenger", ...variantFields.challenger, weight: 50, isControl: false },
        ],
      },
    },
  });
  await audit("create", "experiment", key, { locale });
  revalidateAll();
  redirect("/admin/experiments?created=1");
}

export async function setExperimentStatusAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  const status = str(formData, "status");
  if (!["draft", "active", "paused", "completed"].includes(status)) {
    throw new Error("Invalid experiment status.");
  }
  const experiment = await db.experiment.findUnique({ where: { id }, include: { variants: true } });
  if (!experiment) throw new Error("Experiment not found.");
  if (status === "active") {
    if (experiment.variants.length < 2) throw new Error("Two variants are required to activate a test.");
    await db.experiment.updateMany({
      where: { locale: experiment.locale, status: "active", id: { not: id } },
      data: { status: "paused" },
    });
  }
  await db.experiment.update({
    where: { id },
    data: {
      status,
      ...(status === "active" && !experiment.startedAt ? { startedAt: new Date() } : {}),
    },
  });
  await audit("status", "experiment", id, { status });
  revalidateAll();
  redirect("/admin/experiments");
}

export async function promoteVariantAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  const variantKey = str(formData, "variantKey");
  const experiment = await db.experiment.findUnique({ where: { id } });
  if (!experiment) throw new Error("Experiment not found.");
  const variant = await db.heroVariant.findUnique({
    where: { experimentId_key: { experimentId: id, key: variantKey } },
  });
  if (!variant) throw new Error("Variant not found.");
  await db.$transaction([
    db.heroDefault.upsert({
      where: { locale: experiment.locale },
      create: {
        locale: experiment.locale,
        headline: variant.headline,
        subheadline: variant.subheadline,
        ctaLabel: variant.ctaLabel,
        ctaHref: localizedPath(experiment.locale as "en" | "es", "projects"),
      },
      update: {
        headline: variant.headline,
        subheadline: variant.subheadline,
        ctaLabel: variant.ctaLabel,
        ctaHref: localizedPath(experiment.locale as "en" | "es", "projects"),
      },
    }),
    db.experiment.update({ where: { id }, data: { status: "completed" } }),
  ]);
  await audit("promote", "experiment", id, { variantKey });
  revalidateAll();
  redirect("/admin/experiments?promoted=1");
}

// ---------------------------------------------------------------------------
// Recruiter links
// ---------------------------------------------------------------------------

export interface RecruiterLinkFormState {
  url?: string;
  error?: string;
}

export async function createRecruiterLinkAction(
  _previous: RecruiterLinkFormState,
  formData: FormData,
): Promise<RecruiterLinkFormState> {
  try {
    await requireAdmin();
    const db = requireDb();
    const label = str(formData, "label");
    if (!label) return { error: "A private label is required." };
    const note = optionalStr(formData, "note");
    const days = Math.max(0, int(formData, "expiresDays", 0));
    const token = randomBytes(24).toString("base64url");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const expiresAt = days > 0 ? new Date(Date.now() + days * 24 * 60 * 60 * 1000) : null;
    const link = await db.recruiterLink.create({
      data: { tokenHash, label, note, expiresAt },
    });
    await audit("create", "recruiterLink", link.id, { label });
    revalidateAll();
    return { url: `${siteUrl()}/r/${token}` };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not create the link." };
  }
}

export async function revokeRecruiterLinkAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  if (!id) throw new Error("Missing link id.");
  await db.recruiterLink.update({
    where: { id },
    data: { revokedAt: new Date() },
  });
  await audit("revoke", "recruiterLink", id);
  revalidateAll();
  redirect("/admin/recruiter-links?revoked=1");
}

// ---------------------------------------------------------------------------
// GitHub sync
// ---------------------------------------------------------------------------

export async function addGithubRepoAction(formData: FormData) {
  await requireAdmin();
  requireDb();
  const fullName = str(formData, "fullName");
  if (!fullName) throw new Error("Repository full name is required.");
  await addGithubRepo(fullName);
  await audit("create", "githubRepo", fullName);
  revalidateAll();
  redirect("/admin/sync?added=1");
}

export async function removeGithubRepoAction(formData: FormData) {
  await requireAdmin();
  const db = requireDb();
  const id = str(formData, "id");
  await db.githubRepo.update({ where: { id }, data: { selected: false } });
  await audit("unselect", "githubRepo", id);
  revalidateAll();
  redirect("/admin/sync?removed=1");
}

export async function syncNowAction() {
  await requireAdmin();
  requireDb();
  const result = await syncSelectedRepos();
  await audit("sync", "githubRepos", result.runId, { synced: result.synced, errors: result.errors.length });
  revalidateAll();
  redirect(`/admin/sync?ran=1&synced=${result.synced}&errors=${result.errors.length}`);
}
