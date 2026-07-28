import { describe, expect, it } from "vitest";
import {
  createAudienceJourney,
  validateAudienceJourney,
} from "../src/index.js";

const filledJourney = {
  startingBelief: "I need more content",
  recognitionMoment: "Engagement without applications",
  coreContradiction: "More content does not create readiness",
  oldBeliefToWeaken: "Volume wins",
  mechanismUnderstanding: {
    cause: "Missing recognition",
    effect: "No decision",
  },
  newCategory: "Contrast diagnosis",
  proofRequired: "Case evidence",
  preOfferBelief: "Recognition before persuasion",
  decisionContrast: ["stay", "wait", "act"] as [string, string, string],
  finalEmotionalState: { shouldFeel: "clear", notFeel: "confused" },
  stageAssets: { join_reality: "asset-1" },
};

describe("step05", () => {
  it("fails when decisionContrast length ≠ 3", () => {
    const doc = createAudienceJourney({
      startingBelief: "a",
      recognitionMoment: "b",
      coreContradiction: "c",
      oldBeliefToWeaken: "d",
      mechanismUnderstanding: { cause: "e", effect: "f" },
      newCategory: "g",
      proofRequired: "h",
      preOfferBelief: "i",
      decisionContrast: ["one", "two"] as unknown as [string, string, string],
      finalEmotionalState: { shouldFeel: "j", notFeel: "k" },
    });
    // Bypass create defaults by constructing invalid length via cast after parse path
    const invalid = {
      ...doc,
      decisionContrast: ["only", "two"],
    };
    const result = validateAudienceJourney(invalid);
    expect(result.ok).toBe(false);
  });

  it("draft mode accepts partial stageAssets with INCOMPLETE warnings", () => {
    const doc = createAudienceJourney(filledJourney);
    const r = validateAudienceJourney(doc, { mode: "draft" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect((r.warnings ?? []).filter((w) => w.code === "SCHEMA")).toHaveLength(
        0,
      );
      expect(
        (r.warnings ?? []).some(
          (w) => w.path.startsWith("stageAssets.") && w.code === "INCOMPLETE",
        ),
      ).toBe(true);
    }
  });
});
