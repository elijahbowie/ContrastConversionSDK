import { describe, expect, it } from "vitest";
import {
  createContrastProofChain,
  validateContrastProofChain,
} from "../src/index.js";

const base = () =>
  createContrastProofChain({
    centralThesis: "Recognition before persuasion",
    recognitionEvidence: ["Repeated webinar language"],
    oldFramePrediction: "More content converts",
    contradictingEvidence: "Applications stay flat",
    mechanismChain: { stages: ["engage", "no frame", "no apply"] },
    patternProof: "Pattern across cohorts",
    caseProof: "Case A",
    dataOrDemonstrationProof: "Demo data",
    bestStructuralAnalogy: "Medical misdiagnosis",
    importantDisanalogy: "Not a pure education gap",
    solutionImplication: "Install new diagnosis",
    newSolutionCategory: "Contrast presentation",
    contrastCoverage: {
      reality: true,
      explanation: true,
      solution: true,
    },
  });

describe("step04", () => {
  it("fails when recognitionEvidence is empty", () => {
    const doc = base();
    doc.recognitionEvidence = [];
    expect(validateContrastProofChain(doc).ok).toBe(false);
  });

  it("CHECK_FAILED when any contrastCoverage flag is false in strict", () => {
    const doc = base();
    doc.contrastCoverage.reality = false;
    const result = validateContrastProofChain(doc);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(
        result.issues.some(
          (i) =>
            i.path === "contrastCoverage.reality" && i.code === "CHECK_FAILED",
        ),
      ).toBe(true);
    }
  });
});
