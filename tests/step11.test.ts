import { describe, expect, it } from "vitest";
import {
  createValidationRecord,
  scoreBeliefShift,
  validateValidationRecord,
} from "../src/index.js";

const dims = (n: 1 | 2 | 3 | 4 | 5) => ({
  recognition: n,
  relevance: n,
  contradiction: n,
  mechanism: n,
  proof: n,
  category: n,
  possibility: n,
  offerFit: n,
  qualification: n,
  decision: n,
});

describe("step11", () => {
  it("all 5s → 50 strong", () => {
    const score = scoreBeliefShift(dims(5));
    expect(score.ok && score.value).toEqual({
      total: 50,
      band: "strong",
      perDimension: dims(5),
    });
  });

  it("all 3s → 30 failing_shifts", () => {
    const score = scoreBeliefShift(dims(3));
    expect(score.ok && score.value.total).toBe(30);
    expect(score.ok && score.value.band).toBe("failing_shifts");
  });

  it("<30 → revisit_architecture", () => {
    const score = scoreBeliefShift(dims(2));
    expect(score.ok && score.value.total).toBe(20);
    expect(score.ok && score.value.band).toBe("revisit_architecture");
  });

  it("validates complete record", () => {
    const doc = createValidationRecord({
      testAudience: "Consultants",
      whyRepresentative: "Same segment",
      testFormat: "pilot_webinar",
      beliefShift: dims(5),
      exactAudienceLanguage: ["a", "b", "c"],
      mostRepeatedConfusion: "x",
      strongestObjection: "y",
      earliestBreakInJourney: "mechanism",
      revisionRequired: "r",
      claimNeedingStrongerEvidence: "c",
      assetToRemoveOrSimplify: "a",
      offerIssue: "o",
      nextTest: "n",
    });
    expect(validateValidationRecord(doc).ok).toBe(true);
  });
});
