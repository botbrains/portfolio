import { describe, expect, it } from "vitest";
import {
  assignVariant,
  experimentCookieName,
  isVariantAllowed,
} from "@/lib/experiments";

const variants = [
  { key: "control", weight: 50, isControl: true },
  { key: "challenger", weight: 50, isControl: false },
];

describe("experiment assignment", () => {
  it("is deterministic for the same visitor and experiment", async () => {
    const first = await assignVariant("visitor-123", "hero-2026-en", variants);
    const second = await assignVariant("visitor-123", "hero-2026-en", variants);
    expect(first).toBe(second);
    expect(["control", "challenger"]).toContain(first);
  });

  it("splits a large set of visitors roughly evenly", async () => {
    let control = 0;
    for (let index = 0; index < 2000; index += 1) {
      const assigned = await assignVariant(`visitor-${index}`, "hero-2026-en", variants);
      if (assigned === "control") control += 1;
    }
    const share = control / 2000;
    expect(share).toBeGreaterThan(0.45);
    expect(share).toBeLessThan(0.55);
  });

  it("sanitises cookie names and validates cookies against variants", () => {
    expect(experimentCookieName("hero/2026 en!")).toBe("exp_hero_2026_en_");
    expect(isVariantAllowed("challenger", variants)).toBe(true);
    expect(isVariantAllowed("unknown", variants)).toBe(false);
    expect(isVariantAllowed(undefined, variants)).toBe(false);
  });
});
