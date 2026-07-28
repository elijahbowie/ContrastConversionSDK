import { describe, expect, it } from "vitest";
import {
  createCentralFrameThesis,
  scoreThesis,
  validateCentralFrameThesis,
} from "../src/index.js";

const base = () =>
  createCentralFrameThesis({
    oldFrame: "They need more convincing content",
    expectedRealityIfCorrect: "More content would convert",
    contradictingEvidence: "Engagement high, applications low",
    betterMechanism: "Wrong diagnosis of buyer uncertainty",
    newFrame: "Recognition before persuasion",
    newSolutionCategory: "Contrast diagnosis presentation",
    centralThesis: "Conversion fails when recognition is missing",
    governingLine: "Recognition before persuasion closes deals",
    thesisLadder: {
      fullExplanation: "Full explanation text here",
      coreArgument: "Core argument text",
      centralThesis: "Conversion fails when recognition is missing",
      governingLine: "Recognition before persuasion closes deals",
    },
    thesisTests: {
      specific: true,
      meaningfullyDifferent: true,
      supported: true,
      causal: true,
      actionable: true,
      aligned: true,
      compressible: true,
    },
    confidence: "high",
  });

describe("step03", () => {
  it("fails when 6/7 thesis tests pass", () => {
    const doc = base();
    doc.thesisTests.compressible = false;
    expect(scoreThesis(doc).ok && scoreThesis(doc).value.passed).toBe(6);
    expect(validateCentralFrameThesis(doc).ok).toBe(false);
  });

  it("warns on governing-line word count outside 5–12", () => {
    const doc = base();
    doc.governingLine = "Too short";
    const result = validateCentralFrameThesis(doc);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(
        result.warnings?.some(
          (w) => w.path === "governingLine" && w.severity === "warning",
        ),
      ).toBe(true);
    }
  });
});
