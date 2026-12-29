import { describe, expect, it } from "vitest";
import { localizedPath, readingMinutes, t } from "@/lib/i18n";

describe("localized routing", () => {
  it("keeps English at the root and puts Spanish under /es", () => {
    expect(localizedPath("en", "home")).toBe("/");
    expect(localizedPath("es", "home")).toBe("/es");
    expect(localizedPath("en", "projects")).toBe("/projects");
    expect(localizedPath("es", "projects")).toBe("/es/proyectos");
    expect(localizedPath("en", "project", { slug: "one4-dev" })).toBe("/projects/one4-dev");
    expect(localizedPath("es", "project", { slug: "one4-dev" })).toBe("/es/proyectos/one4-dev");
    expect(localizedPath("es", "resume")).toBe("/es/curriculum");
    expect(localizedPath("es", "recruiter")).toBe("/es/reclutadores");
  });

  it("falls back to English strings and interpolates values", () => {
    expect(t("en", "resume.downloadPdf", { language: "English" })).toContain("English");
    expect(t("es", "recruiter.personalLink", { label: "Acme" })).toContain("Acme");
    expect(t("es", "does.not.exist")).toBe("does.not.exist");
  });

  it("estimates reading time with a minimum of one minute", () => {
    expect(readingMinutes("short text")).toBe(1);
  });
});
