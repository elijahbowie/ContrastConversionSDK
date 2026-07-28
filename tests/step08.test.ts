import { describe, expect, it } from "vitest";
import {
  createSpokenArgument,
  validateSpokenArgument,
} from "../src/index.js";

describe("step08", () => {
  it("fails strict when offerBridge empty", () => {
    const doc = createSpokenArgument({
      presentationOpening: "o",
      recognitionStoryOrScene: "r",
      mainContradiction: "m",
      oldExplanation: "old",
      mechanismReveal: "mr",
      mechanismExample: "me",
      governingLine: "Five word governing line here ok",
      newCategoryStatement: "n",
      methodExplanation: "method",
      caseStudyScript: "case",
      audienceInteraction: "ai",
      decisionPathExplanation: "d",
      offerBridge: "",
      qualificationLanguage: "q",
      investmentExplanation: "i",
      closingInvitation: "c",
      finalGoverningLine: "Five word final governing line",
    });
    expect(validateSpokenArgument(doc).ok).toBe(false);
  });
});
