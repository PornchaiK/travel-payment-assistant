import { describe, expect, it } from "vitest";
import { buildPlan, buildPlannerSummary } from "@/lib/recommendations";
import type { PlannerInput } from "@/lib/schemas";

const sampleInput: PlannerInput = {
  originCountry: "India",
  tripLengthBucket: "mid",
  hasInternationalCard: "yes",
  budgetPreference: "balanced",
  connectivityNeed: "mixed",
  willingToBuyBeforeArrival: "yes",
};

describe("recommendations", () => {
  it("builds an English plan with partner CTAs", () => {
    const plan = buildPlan("en", sampleInput);

    expect(plan.titles.primary).toBe("Best way to pay in Thailand");
    expect(plan.partnerCtas).toHaveLength(3);
    expect(plan.checklist.some((item) => item.includes("UPI"))).toBe(true);
  });

  it("builds a Chinese plan with localized copy", () => {
    const plan = buildPlan("zh-cn", sampleInput);

    expect(plan.titles.primary).toBe("在泰国最适合的支付方式");
    expect(plan.trustNote.includes("二维码")).toBe(true);
  });

  it("creates a summary string for a lead snapshot", () => {
    expect(buildPlannerSummary("en", sampleInput)).toContain("India traveler");
  });
});
