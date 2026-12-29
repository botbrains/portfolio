import { describe, expect, it } from "vitest";
import { experimentResult, probabilityBBeatsA } from "@/lib/stats";

describe("experiment statistics", () => {
  it("favours a clearly better challenger", () => {
    const probability = probabilityBBeatsA(50, 1000, 95, 1000);
    expect(probability).toBeGreaterThan(0.99);
  });

  it("does not claim a difference when both variants perform the same", () => {
    const probability = probabilityBBeatsA(50, 1000, 50, 1000);
    expect(probability).toBeGreaterThan(0.4);
    expect(probability).toBeLessThan(0.6);
  });

  it("marks an underpowered short test as not ready", () => {
    const result = experimentResult({
      variants: [
        { key: "control", visitors: 40, conversions: 4, isControl: true },
        { key: "challenger", visitors: 45, conversions: 7 },
      ],
      minVisitors: 200,
      daysRunning: 3,
      minDays: 14,
    });
    expect(result.ready).toBe(false);
    expect(result.reason).toContain("200");
    expect(result.variants.every((variant) => variant.credibleInterval[0] >= 0)).toBe(true);
    expect(result.variants.every((variant) => variant.credibleInterval[1] <= 1)).toBe(true);
  });

  it("becomes ready once both visitor and day minimums are met", () => {
    const result = experimentResult({
      variants: [
        { key: "control", visitors: 250, conversions: 20, isControl: true },
        { key: "challenger", visitors: 260, conversions: 32 },
      ],
      minVisitors: 200,
      daysRunning: 14,
      minDays: 14,
    });
    expect(result.ready).toBe(true);
    expect(result.probabilityChallengerBeatsControl).toBeGreaterThan(0.5);
    expect(result.lift).not.toBeNull();
  });
});
