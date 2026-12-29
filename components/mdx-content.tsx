import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import type { Locale } from "@/content/types";
import { CopyablePre } from "@/components/copyable-pre";
import { Playground } from "@/components/playground";

function Callout({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="not-prose my-8 rounded-2xl border border-accent/40 bg-accent/5 p-5">
      {title ? (
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.12em] text-accent">
          {title}
        </p>
      ) : null}
      <div className="text-base leading-7 text-ink [&>p:last-child]:mb-0">{children}</div>
    </aside>
  );
}

function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="not-prose my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full rounded-2xl border border-line" />
      {caption ? (
        <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function getMdxComponents(locale: Locale) {
  return {
    Callout,
    Figure,
    Playground: (props: {
      title: string;
      language?: string;
      code?: string;
      codeId?: string;
    }) => <Playground {...props} locale={locale} />,
    pre: (props: ComponentProps<typeof CopyablePre>) => (
      <CopyablePre {...props} locale={locale} />
    ),
    a: ({
      href,
      children,
      node: _node,
      ...rest
    }: AnchorHTMLAttributes<HTMLAnchorElement> & { node?: unknown }) => {
      void _node;
      const external = Boolean(href && /^https?:\/\//.test(href));
      return (
        <a
          href={href}
          {...rest}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          {children}
        </a>
      );
    },
  };
}

export async function MdxContent({
  source,
  locale,
}: {
  source: string;
  locale: Locale;
}) {
  return (
    <div className="prose-portfolio">
      <MDXRemote
        source={source}
        components={getMdxComponents(locale)}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              [rehypePrettyCode, { theme: "github-dark-default", keepBackground: false }],
              rehypeSlug,
            ],
          } as never,
        }}
      />
    </div>
  );
}
