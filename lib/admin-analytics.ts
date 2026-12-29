import { prisma } from "@/lib/prisma";
import { experimentResult } from "@/lib/stats";

export interface AnalyticsFilters {
  days: number;
  locale: "all" | "en" | "es";
}

export interface AnalyticsDashboardData {
  filters: AnalyticsFilters;
  totals: {
    pageviews: number;
    uniqueVisitors: number;
    demoOpens: number;
    resumeDownloads: number;
    skillExports: number;
    contactClicks: number;
    recruiterOpens: number;
  };
  daily: { date: string; pageviews: number; visitors: number }[];
  topPages: { path: string; views: number; visitors: number }[];
  topProjects: { slug: string; views: number; visitors: number }[];
  sources: { host: string; views: number }[];
  funnel: { key: string; label: string; events: number; visitors: number }[];
  experiments: {
    key: string;
    locale: string;
    status: string;
    minVisitors: number;
    minDays: number;
    daysRunning: number;
    result: ReturnType<typeof experimentResult>;
    variantNames: Record<string, string>;
  }[];
  recruiterLinks: {
    id: string;
    label: string;
    revoked: boolean;
    opens: number;
    downloads: number;
    exports: number;
    events: number;
    visitors: number;
  }[];
}

function uniqueVisitors(events: { visitorHash: string }[]): number {
  return new Set(events.map((event) => event.visitorHash)).size;
}

function topLabel(counts: Map<string, number>, limit: number) {
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

export async function getAnalyticsDashboard(
  filters: AnalyticsFilters,
): Promise<AnalyticsDashboardData | null> {
  if (!prisma) return null;
  const days = [7, 30, 90].includes(filters.days) ? filters.days : 30;
  const now = new Date();
  const startOfToday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
  const since = new Date(startOfToday.getTime() - (days - 1) * 24 * 60 * 60 * 1000);

  const events = await prisma.analyticsEvent.findMany({
    where: {
      createdAt: { gte: since },
      ...(filters.locale !== "all" ? { locale: filters.locale } : {}),
    },
    select: {
      type: true,
      path: true,
      visitorHash: true,
      sessionHash: true,
      projectSlug: true,
      experimentKey: true,
      variantKey: true,
      recruiterLinkId: true,
      referrerHost: true,
      createdAt: true,
    },
    orderBy: { createdAt: "asc" },
    take: 100_000,
  });

  const pageviews = events.filter((event) => event.type === "pageview");
  const count = (type: string) => events.filter((event) => event.type === type).length;

  const dayMap = new Map<string, { pageviews: number; visitors: Set<string> }>();
  for (let index = 0; index < days; index += 1) {
    const date = new Date(since.getTime() + index * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    dayMap.set(date, { pageviews: 0, visitors: new Set() });
  }
  for (const event of pageviews) {
    const key = event.createdAt.toISOString().slice(0, 10);
    const entry = dayMap.get(key);
    if (entry) {
      entry.pageviews += 1;
      entry.visitors.add(event.visitorHash);
    }
  }
  const daily = [...dayMap.entries()].map(([date, value]) => ({
    date,
    pageviews: value.pageviews,
    visitors: value.visitors.size,
  }));

  const pathViews = new Map<string, number>();
  const pathVisitors = new Map<string, Set<string>>();
  const projectViews = new Map<string, number>();
  const projectVisitors = new Map<string, Set<string>>();
  const referrerCounts = new Map<string, number>();
  for (const event of pageviews) {
    pathViews.set(event.path, (pathViews.get(event.path) ?? 0) + 1);
    if (!pathVisitors.has(event.path)) pathVisitors.set(event.path, new Set());
    pathVisitors.get(event.path)!.add(event.visitorHash);
    if (event.projectSlug) {
      projectViews.set(event.projectSlug, (projectViews.get(event.projectSlug) ?? 0) + 1);
      if (!projectVisitors.has(event.projectSlug)) projectVisitors.set(event.projectSlug, new Set());
      projectVisitors.get(event.projectSlug)!.add(event.visitorHash);
    }
    if (event.referrerHost) {
      referrerCounts.set(event.referrerHost, (referrerCounts.get(event.referrerHost) ?? 0) + 1);
    }
  }

  const funnelStages: { key: string; label: string; match: (event: (typeof events)[number]) => boolean }[] = [
    { key: "recruiter_open", label: "Recruiter link open", match: (event) => event.type === "recruiter_link_open" },
    { key: "project_view", label: "Project page view", match: (event) => event.type === "pageview" && Boolean(event.projectSlug) },
    { key: "demo_open", label: "Demo open", match: (event) => event.type === "demo_open" },
    { key: "resume_download", label: "Resume download", match: (event) => event.type === "resume_download" },
    { key: "skill_export", label: "Skill matrix export", match: (event) => event.type === "skill_export" },
    { key: "contact_click", label: "Contact click", match: (event) => event.type === "contact_click" },
  ];
  const funnel = funnelStages.map((stage) => {
    const matched = events.filter(stage.match);
    return {
      key: stage.key,
      label: stage.label,
      events: matched.length,
      visitors: uniqueVisitors(matched),
    };
  });

  const experimentRows = await prisma.experiment.findMany({
    include: { variants: true },
    orderBy: { updatedAt: "desc" },
  });
  const experiments = experimentRows
    .filter((experiment) => filters.locale === "all" || experiment.locale === filters.locale)
    .map((experiment) => {
      const variantKeys = experiment.variants.map((variant) => variant.key);
      const exposuresByVariant = new Map<string, Set<string>>();
      const clicksByVariant = new Map<string, Set<string>>();
      for (const key of variantKeys) {
        exposuresByVariant.set(key, new Set());
        clicksByVariant.set(key, new Set());
      }
      for (const event of events) {
        if (event.experimentKey !== experiment.key || !event.variantKey) continue;
        if (!variantKeys.includes(event.variantKey)) continue;
        if (event.type === "pageview") {
          exposuresByVariant.get(event.variantKey)!.add(event.sessionHash ?? event.visitorHash);
        }
        if (event.type === "hero_cta_click") {
          clicksByVariant.get(event.variantKey)!.add(event.sessionHash ?? event.visitorHash);
        }
      }
      const daysRunning = experiment.startedAt
        ? Math.max(0, Math.floor((Date.now() - experiment.startedAt.getTime()) / (24 * 60 * 60 * 1000)))
        : 0;
      const result = experimentResult({
        variants: experiment.variants.map((variant) => ({
          key: variant.key,
          visitors: exposuresByVariant.get(variant.key)?.size ?? 0,
          conversions: clicksByVariant.get(variant.key)?.size ?? 0,
          isControl: variant.isControl,
        })),
        minVisitors: experiment.minVisitors,
        daysRunning,
        minDays: experiment.minDays,
      });
      return {
        key: experiment.key,
        locale: experiment.locale,
        status: experiment.status,
        minVisitors: experiment.minVisitors,
        minDays: experiment.minDays,
        daysRunning,
        result,
        variantNames: Object.fromEntries(
          experiment.variants.map((variant) => [variant.key, variant.name]),
        ),
      };
    });

  const recruiterEvents = events.filter((event) => Boolean(event.recruiterLinkId));
  const recruiterEventMap = new Map<
    string,
    { opens: number; downloads: number; exports: number; events: number; visitors: Set<string> }
  >();
  for (const event of recruiterEvents) {
    const id = event.recruiterLinkId!;
    const entry =
      recruiterEventMap.get(id) ??
      { opens: 0, downloads: 0, exports: 0, events: 0, visitors: new Set<string>() };
    entry.events += 1;
    entry.visitors.add(event.visitorHash);
    if (event.type === "recruiter_link_open" || event.type === "pageview") entry.opens += 1;
    if (event.type === "resume_download") entry.downloads += 1;
    if (event.type === "skill_export") entry.exports += 1;
    recruiterEventMap.set(id, entry);
  }
  const links = await prisma.recruiterLink.findMany({
    orderBy: { createdAt: "desc" },
    take: 30,
  });
  const recruiterLinks = links.map((link) => {
    const entry = recruiterEventMap.get(link.id);
    return {
      id: link.id,
      label: link.label,
      revoked: Boolean(link.revokedAt),
      opens: entry?.opens ?? 0,
      downloads: entry?.downloads ?? 0,
      exports: entry?.exports ?? 0,
      events: entry?.events ?? 0,
      visitors: entry?.visitors.size ?? 0,
    };
  });

  return {
    filters: { days, locale: filters.locale },
    totals: {
      pageviews: pageviews.length,
      uniqueVisitors: uniqueVisitors(pageviews),
      demoOpens: count("demo_open"),
      resumeDownloads: count("resume_download"),
      skillExports: count("skill_export"),
      contactClicks: count("contact_click"),
      recruiterOpens: count("recruiter_link_open"),
    },
    daily,
    topPages: [...pathViews.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([path, views]) => ({
        path,
        views,
        visitors: pathVisitors.get(path)?.size ?? 0,
      })),
    topProjects: [...projectViews.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([slug, views]) => ({
        slug,
        views,
        visitors: projectVisitors.get(slug)?.size ?? 0,
      })),
    sources: topLabel(referrerCounts, 8).map(([host, views]) => ({ host, views })),
    funnel,
    experiments,
    recruiterLinks,
  };
}
