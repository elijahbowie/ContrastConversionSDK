import { describe, expect, it } from "vitest";
import {
  createMechanismDiagnosis,
  scoreMechanism,
  validateMechanismDiagnosis,
} from "../src/index.js";

const base = () =>
  createMechanismDiagnosis({
    validatedToleratedReality: "High engagement without applications",
    currentCopingBehavior: "More content",
    defaultDiagnosis: "Need more convincing",
    evidenceAgainstDiagnosis: {
      ifExpected: "More content would convert",
      insteadObserve: "Engagement rises, applications do not",
    },
    competingMechanisms: ["a", "b", "c", "d", "e"],
    bestSupportedMechanism: "Missing recognition frame",
    causalChain: { stages: ["engage", "no diagnosis", "no apply"] },
    leveragePoint: "Install new diagnosis before CTA",
    mechanismTests: {
      explanatoryPower: true,
      repetition: true,
      failedAttemptFit: true,
      evidence: true,
      actionability: true,
      offerAlignment: true,
    },
    confidence: "high",
  });

describe("step02", () => {
  it("fails with fewer than 5 competing mechanisms", () => {
    const doc = base();
    doc.competingMechanisms = ["a", "b", "c", "d"];
    const result = validateMechanismDiagnosis(doc);
    expect(result.ok).toBe(false);
  });

  it("fails when 5/6 mechanism tests pass", () => {
    const doc = base();
    doc.mechanismTests.offerAlignment = false;
    expect(scoreMechanism(doc).ok && scoreMechanism(doc).value.passed).toBe(5);
    const result = validateMechanismDiagnosis(doc);
    expect(result.ok).toBe(false);
  });

  it("ok when 6/6 pass", () => {
    const result = validateMechanismDiagnosis(base());
    expect(result.ok).toBe(true);
    const score = scoreMechanism(base());
    expect(score.ok && score.value.allPassed).toBe(true);
  });
});
