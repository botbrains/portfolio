import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { projects } from "../content/projects";
import { posts } from "../content/posts";
import {
  experiments,
  experiences,
  heroDefaults,
  profile,
  skills,
} from "../content/resume";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding portfolio content…");

  const profileRow = await prisma.profile.upsert({
    where: { id: "profile" },
    create: {
      id: "profile",
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      github: profile.github,
      website: profile.website,
    },
    update: {
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      github: profile.github,
      website: profile.website,
    },
  });

  for (const locale of ["en", "es"] as const) {
    const tr = profile.translations[locale];
    await prisma.profileTranslation.upsert({
      where: { profileId_locale: { profileId: profileRow.id, locale } },
      create: { profileId: profileRow.id, locale, ...tr },
      update: { ...tr },
    });
  }

  const expIdByKey = new Map<string, string>();
  for (const exp of experiences) {
    const row = await prisma.experience.upsert({
      where: { key: exp.key },
      create: {
        key: exp.key,
        company: exp.company,
        location: exp.location,
        startDate: exp.startDate,
        endDate: exp.endDate,
        current: exp.current,
        sortOrder: exp.sortOrder,
        published: exp.published,
      },
      update: {
        company: exp.company,
        location: exp.location,
        startDate: exp.startDate,
        endDate: exp.endDate,
        current: exp.current,
        sortOrder: exp.sortOrder,
        published: exp.published,
      },
    });
    expIdByKey.set(exp.key, row.id);
    for (const locale of ["en", "es"] as const) {
      const tr = exp.translations[locale];
      await prisma.experienceTranslation.upsert({
        where: { experienceId_locale: { experienceId: row.id, locale } },
        create: { experienceId: row.id, locale, ...tr },
        update: { ...tr },
      });
    }
  }

  const projectIdBySlug = new Map<string, string>();
  for (const project of projects) {
    let githubRepoId: string | null = null;
    if (project.githubRepoFullName) {
      const repo = await prisma.githubRepo.upsert({
        where: { fullName: project.githubRepoFullName },
        create: {
          fullName: project.githubRepoFullName,
          selected: true,
          homepage: project.liveUrl,
          lastPushedAt: null,
        },
        update: {
          selected: true,
        },
      });
      githubRepoId = repo.id;
    }
    const row = await prisma.project.upsert({
      where: { slug: project.slug },
      create: {
        slug: project.slug,
        status: project.status,
        featured: project.featured,
        sortOrder: project.sortOrder,
        demoType: project.demoType,
        demoUrl: project.demoUrl,
        demoPosterUrl: project.demoPosterUrl,
        demoOrigin: project.demoOrigin,
        repoUrl: project.repoUrl,
        liveUrl: project.liveUrl,
        liveUrlStatus: project.liveUrlStatus,
        githubRepoId,
      },
      update: {
        status: project.status,
        featured: project.featured,
        sortOrder: project.sortOrder,
        demoType: project.demoType,
        demoUrl: project.demoUrl,
        demoPosterUrl: project.demoPosterUrl,
        demoOrigin: project.demoOrigin,
        repoUrl: project.repoUrl,
        liveUrl: project.liveUrl,
        liveUrlStatus: project.liveUrlStatus,
        githubRepoId,
      },
    });
    projectIdBySlug.set(project.slug, row.id);
    for (const locale of ["en", "es"] as const) {
      const tr = project.translations[locale];
      await prisma.projectTranslation.upsert({
        where: { projectId_locale: { projectId: row.id, locale } },
        create: { projectId: row.id, locale, ...tr },
        update: { ...tr },
      });
    }
  }

  for (const post of posts) {
    const row = await prisma.post.upsert({
      where: { slug: post.slug },
      create: {
        slug: post.slug,
        status: post.status,
        publishedAt: new Date(post.publishedAt),
        coverImageUrl: post.coverImageUrl,
        tags: post.tags,
      },
      update: {
        status: post.status,
        publishedAt: new Date(post.publishedAt),
        coverImageUrl: post.coverImageUrl,
        tags: post.tags,
      },
    });
    for (const locale of ["en", "es"] as const) {
      const tr = post.translations[locale];
      await prisma.postTranslation.upsert({
        where: { postId_locale: { postId: row.id, locale } },
        create: { postId: row.id, locale, ...tr },
        update: { ...tr },
      });
    }
  }

  await prisma.skillEvidence.deleteMany({});
  for (const skill of skills) {
    const row = await prisma.skill.upsert({
      where: { key: skill.key },
      create: { key: skill.key, category: skill.category, sortOrder: skill.sortOrder },
      update: { category: skill.category, sortOrder: skill.sortOrder },
    });
    for (const locale of ["en", "es"] as const) {
      const tr = skill.translations[locale];
      await prisma.skillTranslation.upsert({
        where: { skillId_locale: { skillId: row.id, locale } },
        create: { skillId: row.id, locale, ...tr },
        update: { ...tr },
      });
    }
    let order = 0;
    for (const evidence of skill.evidence) {
      await prisma.skillEvidence.create({
        data: {
          skillId: row.id,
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

  for (const locale of ["en", "es"] as const) {
    const hero = heroDefaults[locale];
    await prisma.heroDefault.upsert({
      where: { locale },
      create: { locale, ...hero },
      update: { ...hero },
    });
  }

  for (const experiment of experiments) {
    const row = await prisma.experiment.upsert({
      where: { key: experiment.key },
      create: {
        key: experiment.key,
        locale: experiment.locale,
        status: experiment.status,
        metric: experiment.metric,
        startedAt: experiment.startedAt ? new Date(experiment.startedAt) : null,
        minVisitors: experiment.minVisitors,
        minDays: experiment.minDays,
      },
      update: {
        locale: experiment.locale,
        status: experiment.status,
        metric: experiment.metric,
        startedAt: experiment.startedAt ? new Date(experiment.startedAt) : null,
        minVisitors: experiment.minVisitors,
        minDays: experiment.minDays,
      },
    });
    for (const variant of experiment.variants) {
      await prisma.heroVariant.upsert({
        where: { experimentId_key: { experimentId: row.id, key: variant.key } },
        create: { experimentId: row.id, ...variant },
        update: {
          name: variant.name,
          headline: variant.headline,
          subheadline: variant.subheadline,
          ctaLabel: variant.ctaLabel,
          weight: variant.weight,
          isControl: variant.isControl,
        },
      });
    }
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
