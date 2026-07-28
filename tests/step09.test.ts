import { describe, expect, it } from "vitest";
import { createVisualPlan, validateVisualPlan } from "../src/index.js";

describe("step09", () => {
  it("fails when slide missing focal point", () => {
    const doc = createVisualPlan({
      slides: [
        {
          slideNumber: 1,
          argumentHeadline: "Headline",
          slideJob: "recognition",
          hears: "h",
          sees: "s",
          visualFormat: "sentence",
          mainFocalPoint: "",
          supportingDetail: "d",
          revealSequence: "r",
          callbackOrMotif: "c",
          sourceOrQualification: "q",
        },
      ],
      deckSystem: {
        primaryVisualMetaphor: "m",
        oldFrameTreatment: "o",
        newFrameTreatment: "n",
        proofTreatment: "p",
        governingPrincipleTreatment: "g",
        fontHierarchy: "f",
        slideDensityRules: "s",
        diagramStyle: "d",
        imageRules: "i",
        animationRules: "a",
      },
    });
    expect(validateVisualPlan(doc).ok).toBe(false);
  });
});
