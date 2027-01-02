import { prisma } from "@/lib/prisma";
import { checkLiveUrl } from "@/lib/demo";

export interface GithubRepoMetadata {
  fullName: string;
  description: string | null;
  homepage: string | null;
  htmlUrl: string;
  languages: Record<string, number>;
  stars: number;
  forks: number;
  license: string | null;
  archived: boolean;
  defaultBranch: string | null;
  lastPushedAt: string | null;
  visibility: string | null;
}

export interface GithubRepoSnapshot {
  description: string | null;
  homepage: string | null;
  languages: Record<string, number>;
  stars: number;
  forks: number;
  license: string | null;
  archived: boolean;
  defaultBranch: string | null;
  lastPushedAt: Date | null;
}

export interface GithubMergeResult {
  repo: GithubRepoSnapshot;
  liveUrlStatus: "ok" | "broken" | "unverified" | "archived";
  usedHomepage: boolean;
}

/**
 * Merge freshly fetched metadata into a stored repository without touching
 * curated project fields. Homepage only becomes the live URL when curated copy
 * does not already have a working live URL.
 */
export function mergeGithubMetadata(input: {
  fetched: GithubRepoMetadata;
  existingRepo: GithubRepoSnapshot | null;
  curated: { liveUrl: string | null; liveUrlStatus: string | null } | null;
  homepageStatus: "ok" | "broken" | "unverified";
}): GithubMergeResult {
  const fetched: GithubRepoMetadata = input.fetched;
  const repo: GithubRepoSnapshot = {
    description: fetched.description,
    homepage: fetched.homepage,
    languages: fetched.languages,
    stars: fetched.stars,
    forks: fetched.forks,
    license: fetched.license,
    archived: fetched.archived,
    defaultBranch: fetched.defaultBranch,
    lastPushedAt: fetched.lastPushedAt ? new Date(fetched.lastPushedAt) : null,
  };
  const curatedHasWorkingLiveUrl = Boolean(
    input.curated?.liveUrl && input.curated.liveUrlStatus === "ok",
  );
  const curatedArchived = input.curated?.liveUrlStatus === "archived";
  const usedHomepage = Boolean(fetched.homepage && !curatedHasWorkingLiveUrl && !curatedArchived);
  let liveUrlStatus: "ok" | "broken" | "unverified" | "archived" = "unverified";
  if (curatedArchived) {
    liveUrlStatus = "archived";
  } else if (curatedHasWorkingLiveUrl) {
    liveUrlStatus = "ok";
  } else if (fetched.homepage) {
    liveUrlStatus = input.homepageStatus;
  } else if (input.curated?.liveUrl) {
    liveUrlStatus = (input.curated.liveUrlStatus as "ok" | "broken" | "unverified") ??
      "unverified";
  }
  return { repo, liveUrlStatus, usedHomepage };
}

export async function fetchGithubRepo(
  fullName: string,
  token?: string,
): Promise<GithubRepoMetadata> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "donovan-portfolio-sync/1.0",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const repoUrl = `https://api.github.com/repos/${fullName}`;
  const response = await fetch(repoUrl, { headers, signal: AbortSignal.timeout(12000) });
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} for ${fullName}`);
  }
  const data = (await response.json()) as {
    full_name: string;
    description: string | null;
    homepage: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    license: { spdx_id?: string | null; key?: string | null } | null;
    archived: boolean;
    default_branch: string | null;
    pushed_at: string | null;
    visibility?: string;
  };
  let languages: Record<string, number> = {};
  try {
    const langResponse = await fetch(`${repoUrl}/languages`, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (langResponse.ok) {
      languages = (await langResponse.json()) as Record<string, number>;
    }
  } catch {
    languages = {};
  }
  const homepage = data.homepage?.trim() ? data.homepage.trim() : null;
  return {
    fullName: data.full_name,
    description: data.description,
    homepage,
    htmlUrl: data.html_url,
    languages,
    stars: data.stargazers_count ?? 0,
    forks: data.forks_count ?? 0,
    license: data.license?.spdx_id ?? data.license?.key ?? null,
    archived: Boolean(data.archived),
    defaultBranch: data.default_branch ?? null,
    lastPushedAt: data.pushed_at,
    visibility: data.visibility ?? null,
  };
}

export async function addGithubRepo(fullName: string): Promise<GithubRepoMetadata> {
  if (!prisma) throw new Error("Database is not configured.");
  const trimmed = fullName
    .trim()
    .replace(/^https?:\/\/github\.com\//i, "")
    .replace(/\.git$/i, "")
    .replace(/^\/+|\/+$/g, "");
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(trimmed)) {
    throw new Error("Use the owner/repo format.");
  }
  const metadata = await fetchGithubRepo(trimmed, process.env.GITHUB_TOKEN);
  const homepageStatus = metadata.homepage
    ? await checkLiveUrl(metadata.homepage)
    : "unverified";
  const existing = await prisma.githubRepo.findUnique({
    where: { fullName: metadata.fullName },
    include: { project: true },
  });
  const merged = mergeGithubMetadata({
    fetched: metadata,
    existingRepo: existing
      ? {
          description: existing.description,
          homepage: existing.homepage,
          languages: (existing.languages as Record<string, number> | null) ?? {},
          stars: existing.stars,
          forks: existing.forks,
          license: existing.license,
          archived: existing.archived,
          defaultBranch: existing.defaultBranch,
          lastPushedAt: existing.lastPushedAt,
        }
      : null,
    curated: existing?.project
      ? {
          liveUrl: existing.project.liveUrl,
          liveUrlStatus: existing.project.liveUrlStatus,
        }
      : null,
    homepageStatus,
  });
  await prisma.githubRepo.upsert({
    where: { fullName: metadata.fullName },
    create: {
      fullName: metadata.fullName,
      selected: true,
      ...merged.repo,
      liveUrlOk: merged.liveUrlStatus === "ok",
      lastSyncedAt: new Date(),
    },
    update: {
      selected: true,
      ...merged.repo,
      liveUrlOk: merged.liveUrlStatus === "ok",
      lastSyncedAt: new Date(),
    },
  });
  return metadata;
}

export async function syncSelectedRepos(): Promise<{
  runId: string | null;
  synced: number;
  errors: string[];
}> {
  if (!prisma) return { runId: null, synced: 0, errors: ["Database not configured"] };
  const run = await prisma.githubSyncRun.create({
    data: { status: "running" },
  });
  const errors: string[] = [];
  let synced = 0;
  try {
    const repos = await prisma.githubRepo.findMany({
      where: { selected: true },
      include: { project: true },
    });
    for (const repo of repos) {
      try {
        const metadata = await fetchGithubRepo(repo.fullName, process.env.GITHUB_TOKEN);
        const homepageStatus = metadata.homepage
          ? await checkLiveUrl(metadata.homepage)
          : "unverified";
        const merged = mergeGithubMetadata({
          fetched: metadata,
          existingRepo: {
            description: repo.description,
            homepage: repo.homepage,
            languages: (repo.languages as Record<string, number> | null) ?? {},
            stars: repo.stars,
            forks: repo.forks,
            license: repo.license,
            archived: repo.archived,
            defaultBranch: repo.defaultBranch,
            lastPushedAt: repo.lastPushedAt,
          },
          curated: repo.project
            ? {
                liveUrl: repo.project.liveUrl,
                liveUrlStatus: repo.project.liveUrlStatus,
              }
            : null,
          homepageStatus,
        });
        await prisma.githubRepo.update({
          where: { id: repo.id },
          data: {
            ...merged.repo,
            liveUrlOk: merged.liveUrlStatus === "ok",
            lastSyncedAt: new Date(),
          },
        });
        if (repo.project) {
          await prisma.project.update({
            where: { id: repo.project.id },
            data: {
              repoUrl: metadata.htmlUrl,
              ...(merged.usedHomepage && metadata.homepage
                ? {
                    liveUrl: metadata.homepage,
                    liveUrlStatus: merged.liveUrlStatus,
                  }
                : {}),
            },
          });
        }
        synced += 1;
      } catch (error) {
        errors.push(
          `${repo.fullName}: ${error instanceof Error ? error.message : "sync failed"}`,
        );
      }
    }
    await prisma.githubSyncRun.update({
      where: { id: run.id },
      data: {
        status: errors.length > 0 ? "completed_with_errors" : "completed",
        finishedAt: new Date(),
        stats: { synced, total: repos.length },
        errors,
      },
    });
    return { runId: run.id, synced, errors };
  } catch (error) {
    const message = error instanceof Error ? error.message : "sync failed";
    await prisma.githubSyncRun.update({
      where: { id: run.id },
      data: {
        status: "failed",
        finishedAt: new Date(),
        errors: [message],
      },
    });
    return { runId: run.id, synced, errors: [message] };
  }
}
