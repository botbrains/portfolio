import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Rss } from "lucide-react";
import type { Locale } from "@/content/types";
import { getPosts } from "@/lib/content";
import { formatDate, isLocale, localizedPath, readingMinutes, t } from "@/lib/i18n";
import { pageAlternates, ogImageUrl } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { WavyDivider } from "@/components/wavy-divider";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const title = t(locale, "blog.title");
  const description = t(locale, "blog.intro");
  return {
    title,
    description,
    alternates: pageAlternates(locale, "blog"),
    openGraph: {
      title,
      description,
      images: [{ url: ogImageUrl({ title, subtitle: description, locale }) }],
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const posts = await getPosts(locale);
  return (
    <PageShell locale={locale} path={localizedPath(locale, "blog")}>
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h1 className="heading-gradient font-serif text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t(locale, "blog.title")}
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted">{t(locale, "blog.intro")}</p>
        </div>
        <a
          href="/feed.xml"
          className="button-outline inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold"
        >
          <Rss className="h-4 w-4 text-accent" aria-hidden />
          {t(locale, "blog.feed")}
        </a>
      </header>
      <WavyDivider className="mt-6 opacity-70" />

      {posts.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-line bg-panel p-6 text-muted">
          {t(locale, "blog.noPosts")}
        </p>
      ) : (
        <div className="mt-12 divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <article key={post.slug} className="grid gap-4 py-8 md:grid-cols-[180px_1fr] md:gap-10">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <p>{formatDate(post.publishedAt, locale)}</p>
                <p className="mt-1 font-normal normal-case tracking-normal">
                  {t(locale, "blog.readingTime", { minutes: readingMinutes(post.bodyMdx) })}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {post.tags.join(" · ")}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold leading-tight tracking-tight text-ink">
                  <Link href={localizedPath(locale, "post", { slug: post.slug })} className="transition hover:text-accent">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{post.excerpt}</p>
                <Link
                  href={localizedPath(locale, "post", { slug: post.slug })}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent underline-offset-4 hover:underline"
                >
                  {t(locale, "blog.read")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
}
