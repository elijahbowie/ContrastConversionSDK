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
});
