import { describe, expect, it } from "vitest";
import {
  createFulfillmentFeedback,
  validateFulfillmentFeedback,
} from "../src/index.js";

const filled = {
  promisedInstalledOutcome: "Installed diagnosis skill",
  clientStatedExpectation: "Clearer applications",
  baselineMetrics: ["apps/month", "close rate", "fulfillment NPS"] as const,
  requiredClientBehaviors: [
    "run weekly diagnosis",
    "capture objections",
    "revise claim weekly",
  ] as const,
  commonImplementationBottlenecks: [
    "skips recognition",
    "over-explains",
    "offer too early",
  ] as const,
  repeatedConfusion: "When to present offer",
  strongestSuccessfulPattern: "Recognition before persuasion",
  highEffortFailurePattern: "More content without frame shift",
  qualificationSignalDiscovered: "Already tried content fixes",
  methodologyRevisionRequired: "Tighten contradiction evidence",
  offerRevisionRequired: "Narrow installed outcome",
  presentationClaimToClarify: "Recognition closes deals",
  proofAssetCreated: "Before/after application rates",
  nextConstraintDiscovered: "Fulfillment capacity",
  potentialAscensionCategory: "Operator coaching",
  evidenceAscensionAppropriate: "Cohort outcomes",
};

describe("step14 create/validate", () => {
  it("create defaults validate as draft with warnings", () => {
    const doc = createFulfillmentFeedback();
    const draft = validateFulfillmentFeedback(doc, { mode: "draft" });
    expect(draft.ok).toBe(true);
    if (draft.ok) {
      expect((draft.warnings?.length ?? 0) > 0).toBe(true);
    }
  });

  it("create defaults fail strict", () => {
    const doc = createFulfillmentFeedback();
    const strict = validateFulfillmentFeedback(doc, { mode: "strict" });
    expect(strict.ok).toBe(false);
  });

  it("filled doc passes draft and strict", () => {
    const doc = createFulfillmentFeedback({ ...filled });
    const draft = validateFulfillmentFeedback(doc, { mode: "draft" });
    const strict = validateFulfillmentFeedback(doc, { mode: "strict" });
    expect(draft.ok).toBe(true);
    expect(strict.ok).toBe(true);
  });
});
