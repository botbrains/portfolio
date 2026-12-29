import { prisma } from "@/lib/prisma";

export async function seedCounts() {
  const fallback = {
    projects: 5,
    posts: 2,
    experiments: 2,
    recruiterLinks: 0,
    events30d: 0,
    selectedRepos: 0,
  };
  if (!prisma) return fallback;
  try {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [projects, posts, experiments, recruiterLinks, events30d, selectedRepos] =
      await Promise.all([
        prisma.project.count(),
        prisma.post.count(),
        prisma.experiment.count(),
        prisma.recruiterLink.count(),
        prisma.analyticsEvent.count({ where: { createdAt: { gte: since } } }),
        prisma.githubRepo.count({ where: { selected: true } }),
      ]);
    return { projects, posts, experiments, recruiterLinks, events30d, selectedRepos };
  } catch (error) {
    console.error("seedCounts:", error);
    return fallback;
  }
}
