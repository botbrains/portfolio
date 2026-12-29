import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectForm, type ProjectEditorData } from "@/components/admin/project-form";

export const dynamic = "force-dynamic";

const emptyProject: ProjectEditorData = {
  slug: "",
  status: "draft",
  featured: false,
  sortOrder: 0,
  demoType: null,
  demoUrl: null,
  repoUrl: null,
  liveUrl: null,
  liveUrlStatus: null,
  githubRepoFullName: null,
  translations: {},
};

export default async function AdminProjectEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  if (!prisma) {
    return <p className="text-sm text-muted">Connect the database to edit projects.</p>;
  }
  if (id === "new") {
    return <ProjectForm project={emptyProject} />;
  }
  const project = await prisma.project.findUnique({
    where: { id },
    include: { translations: true, githubRepo: { select: { fullName: true } } },
  });
  if (!project) notFound();
  const data: ProjectEditorData = {
    id: project.id,
    slug: project.slug,
    status: project.status,
    featured: project.featured,
    sortOrder: project.sortOrder,
    demoType: project.demoType,
    demoUrl: project.demoUrl,
    repoUrl: project.repoUrl,
    liveUrl: project.liveUrl,
    liveUrlStatus: project.liveUrlStatus,
    githubRepoFullName: project.githubRepo?.fullName ?? null,
    translations: {},
  };
  for (const tr of project.translations) {
    if (tr.locale !== "en" && tr.locale !== "es") continue;
    data.translations[tr.locale] = {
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
      published: tr.published,
    };
  }
  return <ProjectForm project={data} saved={saved === "1"} />;
}
