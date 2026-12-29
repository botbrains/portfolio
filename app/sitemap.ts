import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/content";
import { localizedPath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ["en", "es"] as const) {
    entries.push(
      {
        url: absoluteUrl(localizedPath(locale, "home")),
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: absoluteUrl(localizedPath(locale, "projects")),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: absoluteUrl(localizedPath(locale, "blog")),
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: absoluteUrl(localizedPath(locale, "resume")),
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: absoluteUrl(localizedPath(locale, "privacy")),
        changeFrequency: "yearly",
        priority: 0.2,
      },
    );
    const [projects, posts] = await Promise.all([
      getProjects(locale),
      getPosts(locale),
    ]);
    for (const project of projects) {
      entries.push({
        url: absoluteUrl(localizedPath(locale, "project", { slug: project.slug })),
        changeFrequency: "monthly",
        priority: project.featured ? 0.9 : 0.7,
      });
    }
    for (const post of posts) {
      entries.push({
        url: absoluteUrl(localizedPath(locale, "post", { slug: post.slug })),
        lastModified: post.publishedAt,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }
  return entries;
}
