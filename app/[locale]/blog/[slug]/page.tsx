import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Locale } from "@/content/types";
import { getPost } from "@/lib/content";
import { formatDate, isLocale, localizedPath, readingMinutes, t } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { MdxContent } from "@/components/mdx-content";
import { BreadcrumbsJsonLd, JsonLd } from "@/components/json-ld";
import { absoluteUrl, siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const post = await getPost(slug, locale);
  if (!post) return { title: "Article" };
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: pageAlternates(locale, "post", post.slug),
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      type: "article",
      publishedTime: post.publishedAt,
      tags: post.tags,
      images: [{ url: ogImageUrl({ title: post.title, subtitle: post.excerpt, locale }) }],
    },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.seoDescription },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const post = await getPost(slug, locale);
  if (!post) notFound();
  const url = absoluteUrl(localizedPath(locale, "post", { slug: post.slug }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    inLanguage: locale,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: "Donovan Roberts", url: siteUrl() },
    publisher: { "@type": "Person", name: "Donovan Roberts", url: siteUrl() },
    keywords: post.tags.join(", "),
  };
  return (
    <PageShell locale={locale} path={localizedPath(locale, "post", { slug: post.slug })}>
      <JsonLd data={jsonLd} />
      <BreadcrumbsJsonLd
        items={[
          { name: t(locale, "common.home"), url: absoluteUrl(localizedPath(locale, "home")) },
          { name: t(locale, "blog.title"), url: absoluteUrl(localizedPath(locale, "blog")) },
          { name: post.title, url },
        ]}
      />
      <Link
        href={localizedPath(locale, "blog")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t(locale, "blog.backToBlog")}
      </Link>
      <article className="mx-auto mt-6 max-w-3xl">
        <header className="border-b border-line pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            {post.tags.join(" · ")}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">{post.excerpt}</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {t(locale, "blog.published")} {formatDate(post.publishedAt, locale)} ·{" "}
            {t(locale, "blog.readingTime", { minutes: readingMinutes(post.bodyMdx) })}
          </p>
        </header>
        <div className="mt-8">
          <MdxContent source={post.bodyMdx} locale={locale} />
        </div>
      </article>
    </PageShell>
  );
}
