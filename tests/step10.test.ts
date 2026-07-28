import { describe, expect, it } from "vitest";
import { createOffer, validateOffer } from "../src/index.js";

const base = () =>
  createOffer({
    offerName: "Install",
    audience: "Consultants",
    installedOutcome: "Outcome",
    beforeState: "Before",
    afterState: "After",
    coreMechanism: "Mechanism",
    implementationPhases: ["1", "2", "3", "4", "5"],
    mainDeliverables: ["a", "b", "c"],
    supportMechanisms: ["s1", "s2", "s3"],
    clientResponsibilities: ["c1", "c2", "c3"],
    fitCriteria: ["fit"],
    nonFitCriteria: ["nofit"],
    relevantAlternatives: {
      continue: "c",
      buildIndependently: "b",
      useGuidedImplementation: "g",
    },
    investment: "$10k",
    paymentOptions: ["full"],
    nextAction: "Apply",
    offerBridge: "Bridge paragraph",
    ctaType: "application",
  });

describe("step10", () => {
  it("fails when phases ≠ 5", () => {
    const doc = base();
    doc.implementationPhases = ["1", "2", "3"];
    expect(validateOffer(doc).ok).toBe(false);
  });

  it("fails when deliverables ≠ 3", () => {
    const doc = base();
    doc.mainDeliverables = ["a", "b"];
    expect(validateOffer(doc).ok).toBe(false);
  });
});
