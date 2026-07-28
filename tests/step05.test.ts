import { describe, expect, it } from "vitest";
import {
  createAudienceJourney,
  validateAudienceJourney,
} from "../src/index.js";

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
});
