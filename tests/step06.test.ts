import { describe, expect, it } from "vitest";
import {
  createContrastAssets,
  validateContrastAssets,
} from "../src/index.js";

const proof = {
  title: "Case",
  before: "Before",
  oldDiagnosis: "Old",
  mechanism: "Mech",
  intervention: "Int",
  result: "Result",
  conditionsOrLimitations: "Limits",
  job: "Prove mechanism",
};

const base = () =>
  createContrastAssets({
    recognitionScene: "Scene",
    exactAudienceLanguage: ["a", "b", "c"],
    anchorContrast: "Anchor",
    importantLimitation: "Limit",
    anchorNumber: "42",
    mechanismChain: { stages: ["1", "2"] },
    replacementChain: { stages: ["1", "2"] },
    diagnosisLine: "Five word diagnosis line here",
    mechanismLine: "Five word mechanism line here",
    solutionLine: "Five word solution line here",
    proofAssets: [proof, undefined, undefined],
    decisionContrast: {
      continue: "continue",
      buildIndependently: "build",
      useGuided: "guided",
    },
  });

describe("step06", () => {
  it("fails with no proof asset", () => {
    const doc = base();
    // Empty first asset = no present assets
    doc.proofAssets = [
      {
        title: "",
        before: "",
        oldDiagnosis: "",
        mechanism: "",
        intervention: "",
        result: "",
        conditionsOrLimitations: "",
        job: "",
      },
      undefined,
      undefined,
    ];
    expect(validateContrastAssets(doc).ok).toBe(false);
  });

  it("CHECK_FAILED when stages length is 6", () => {
    const doc = base();
    doc.mechanismChain = { stages: ["1", "2", "3", "4", "5", "6"] };
    const result = validateContrastAssets(doc);
    expect(result.ok).toBe(false);
  });

  it("CHECK_FAILED when stages length is 0", () => {
    const doc = base();
    doc.mechanismChain = { stages: [] };
    const result = validateContrastAssets(doc);
    expect(result.ok).toBe(false);
  });
});
