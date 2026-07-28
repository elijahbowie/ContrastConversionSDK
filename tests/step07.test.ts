import { describe, expect, it } from "vitest";
import {
  SKELETON_SECTIONS,
  createPresentationSkeleton,
  validatePresentationSkeleton,
} from "../src/index.js";

const fullSectionMap = () =>
  SKELETON_SECTIONS.map((section) => ({
    section,
    purpose: "p",
    requiredBeliefShift: "b",
    time: "5m",
  }));

describe("step07", () => {
  it("fails when slide missing oneJob", () => {
    const doc = createPresentationSkeleton({
      totalDuration: "60m",
      desiredNextAction: "Apply",
      openingBelief: "Old",
      preOfferBelief: "New",
      finalDecisionQuestion: "Decide?",
      sectionMap: [...fullSectionMap()],
      slides: [
        {
          slideNumber: 1,
          workingHeadline: "H",
          oneJob: "",
          currentBelief: "a",
          newBelief: "b",
          asset: "c",
          evidence: "d",
          audienceInteraction: "e",
          transition: "f",
          estimatedTime: "2m",
        },
      ],
    });
    expect(validatePresentationSkeleton(doc).ok).toBe(false);
  });

  it("fails strict when sectionMap incomplete", () => {
    const doc = createPresentationSkeleton({
      totalDuration: "60m",
      desiredNextAction: "Apply",
      openingBelief: "Old",
      preOfferBelief: "New",
      finalDecisionQuestion: "Decide?",
      sectionMap: [
        {
          section: "Recognition",
          purpose: "p",
          requiredBeliefShift: "b",
          time: "5m",
        },
      ],
      slides: [
        {
          slideNumber: 1,
          workingHeadline: "H",
          oneJob: "Recognize",
          currentBelief: "a",
          newBelief: "b",
          asset: "c",
          evidence: "d",
          audienceInteraction: "e",
          transition: "f",
          estimatedTime: "2m",
        },
      ],
    });
    expect(validatePresentationSkeleton(doc).ok).toBe(false);
  });

  const slideStringFields = [
    "workingHeadline",
    "oneJob",
    "currentBelief",
    "newBelief",
    "asset",
    "evidence",
    "audienceInteraction",
    "transition",
    "estimatedTime",
  ] as const;

  function skeletonWithEmptySlideField(
    emptyField: (typeof slideStringFields)[number],
  ) {
    const slide = {
      slideNumber: 1,
      workingHeadline: "H",
      oneJob: "Recognize",
      currentBelief: "a",
      newBelief: "b",
      asset: "c",
      evidence: "d",
      audienceInteraction: "e",
      transition: "f",
      estimatedTime: "2m",
    };
    slide[emptyField] = "";
    return createPresentationSkeleton({
      totalDuration: "60m",
      desiredNextAction: "Apply",
      openingBelief: "Old",
      preOfferBelief: "New",
      finalDecisionQuestion: "Decide?",
      sectionMap: [...fullSectionMap()],
      slides: [slide],
    });
  }

  it.each(slideStringFields)(
    "strict CHECK_FAILED when slides[0].%s empty",
    (field) => {
      const result = validatePresentationSkeleton(skeletonWithEmptySlideField(field));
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

  it.each(slideStringFields)(
    "draft INCOMPLETE when slides[0].%s empty",
    (field) => {
      const result = validatePresentationSkeleton(
        skeletonWithEmptySlideField(field),
        { mode: "draft" },
      );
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
