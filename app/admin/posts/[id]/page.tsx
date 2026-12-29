import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PostForm, type PostEditorData } from "@/components/admin/post-form";

export const dynamic = "force-dynamic";

const emptyPost: PostEditorData = {
  slug: "",
  status: "draft",
  publishedAt: null,
  coverImageUrl: null,
  tags: [],
  translations: {},
};

export default async function AdminPostEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  if (!prisma) {
    return <p className="text-sm text-muted">Connect the database to edit posts.</p>;
  }
  if (id === "new") return <PostForm post={emptyPost} />;
  const post = await prisma.post.findUnique({
    where: { id },
    include: { translations: true },
  });
  if (!post) notFound();
  const data: PostEditorData = {
    id: post.id,
    slug: post.slug,
    status: post.status,
    publishedAt: post.publishedAt?.toISOString() ?? null,
    coverImageUrl: post.coverImageUrl,
    tags: post.tags,
    translations: {},
  };
  for (const tr of post.translations) {
    if (tr.locale !== "en" && tr.locale !== "es") continue;
    data.translations[tr.locale] = {
      title: tr.title,
      excerpt: tr.excerpt,
      bodyMdx: tr.bodyMdx,
      seoTitle: tr.seoTitle,
      seoDescription: tr.seoDescription,
      published: tr.published,
    };
  }
  return <PostForm post={data} saved={saved === "1"} />;
}
