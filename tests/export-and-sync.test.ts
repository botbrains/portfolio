import { describe, expect, it } from "vitest";
import { buildSkillsCsv } from "@/lib/skills-export";
import { isAllowedDemoUrl } from "@/lib/demo";
import { mergeGithubMetadata } from "@/lib/github-sync";
import { localizedPath } from "@/lib/i18n";
import type { GithubRepoMetadata } from "@/lib/github-sync";

describe("skill matrix CSV", () => {
  it("includes a BOM, headers, evidence, proof links, and escapes commas", () => {
    const csv = buildSkillsCsv(
      [
        {
          key: "react",
          category: "development",
          name: "React & Next.js",
          description: "Interfaces",
          evidence: [
            {
              label: "one4.dev, production",
              detail: "Built a page, then fixed it",
              href: localizedPath("en", "project", { slug: "one4-dev" }),
            },
          ],
        },
      ],
      "en",
    );
    expect(csv.startsWith("\uFEFFSkill,Category,Evidence,Proof,Proof link")).toBe(true);
    expect(csv).toContain('"one4.dev, production"');
    expect(csv).toContain("https://portfolio.one4.dev/projects/one4-dev");
    expect(csv.endsWith("\r\n")).toBe(true);
  });

  it("uses Spanish headers and localized proof paths", () => {
    const csv = buildSkillsCsv(
      [
        {
          key: "docker",
          category: "systems",
          name: "Docker",
          description: "Contenedores",
          evidence: [
            {
              label: "Cat Rave Radio",
              detail: "Servicio en Docker",
              href: localizedPath("es", "project", { slug: "cat-rave-radio" }),
            },
          ],
        },
      ],
      "es",
    );
    expect(csv).toContain("Habilidad,Categoría,Evidencia,Prueba,Enlace de prueba");
    expect(csv).toContain("/es/proyectos/cat-rave-radio");
  });
});

describe("demo origin allowlist", () => {
  it("allows only https://one4.dev", () => {
    expect(isAllowedDemoUrl("https://one4.dev/#playground")).toBe(true);
    expect(isAllowedDemoUrl("http://one4.dev/#playground")).toBe(false);
    expect(isAllowedDemoUrl("https://evil.example/embed")).toBe(false);
    expect(isAllowedDemoUrl("not a url")).toBe(false);
  });
});

describe("GitHub metadata merge", () => {
  const fetched: GithubRepoMetadata = {
    fullName: "botbrains/Miner4",
    description: "A marketplace",
    homepage: "https://miner4.vercel.app",
    htmlUrl: "https://github.com/botbrains/Miner4",
    languages: { TypeScript: 1000 },
    stars: 3,
    forks: 1,
    license: "GPL-3.0",
    archived: false,
    defaultBranch: "main",
    lastPushedAt: "2026-05-13T00:00:00.000Z",
    visibility: "public",
  };

  it("keeps a curated working live URL instead of replacing it", () => {
    const merged = mergeGithubMetadata({
      fetched,
      existingRepo: null,
      curated: { liveUrl: "https://one4.dev", liveUrlStatus: "ok" },
      homepageStatus: "broken",
    });
    expect(merged.usedHomepage).toBe(false);
    expect(merged.liveUrlStatus).toBe("ok");
    expect(merged.repo.stars).toBe(3);
  });

  it("uses the repository homepage when there is no working curated URL", () => {
    const merged = mergeGithubMetadata({
      fetched,
      existingRepo: null,
      curated: { liveUrl: null, liveUrlStatus: null },
      homepageStatus: "ok",
    });
    expect(merged.usedHomepage).toBe(true);
    expect(merged.liveUrlStatus).toBe("ok");
  });

  it("flags an offline homepage without erasing metadata", () => {
    const merged = mergeGithubMetadata({
      fetched,
      existingRepo: null,
      curated: { liveUrl: null, liveUrlStatus: null },
      homepageStatus: "broken",
    });
    expect(merged.usedHomepage).toBe(true);
    expect(merged.liveUrlStatus).toBe("broken");
    expect(merged.repo.description).toBe("A marketplace");
  });
});
