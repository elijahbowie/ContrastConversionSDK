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

  const fullDeck = {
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
  };

  const visualStringFields = [
    "argumentHeadline",
    "hears",
    "sees",
    "mainFocalPoint",
    "supportingDetail",
    "revealSequence",
    "callbackOrMotif",
    "sourceOrQualification",
  ] as const;

  function visualWithEmptySlideField(
    emptyField: (typeof visualStringFields)[number],
  ) {
    const slide = {
      slideNumber: 1,
      argumentHeadline: "Headline",
      slideJob: "recognition" as const,
      hears: "h",
      sees: "s",
      visualFormat: "sentence" as const,
      mainFocalPoint: "focal",
      supportingDetail: "d",
      revealSequence: "r",
      callbackOrMotif: "c",
      sourceOrQualification: "q",
    };
    slide[emptyField] = "";
    return createVisualPlan({ slides: [slide], deckSystem: fullDeck });
  }

  it.each(visualStringFields)(
    "strict CHECK_FAILED when slides[0].%s empty",
    (field) => {
      const result = validateVisualPlan(visualWithEmptySlideField(field));
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(
          result.issues.some(
            (i) => i.path === `slides[0].${field}` && i.code === "CHECK_FAILED",
          ),
        ).toBe(true);
      }
    },
  );

  it.each(visualStringFields)(
    "draft INCOMPLETE when slides[0].%s empty",
    (field) => {
      const result = validateVisualPlan(visualWithEmptySlideField(field), {
        mode: "draft",
      });
      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(
          result.warnings?.some(
            (w) => w.path === `slides[0].${field}` && w.code === "INCOMPLETE",
          ),
        ).toBe(true);
      }
    },
  );
});
