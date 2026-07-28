import { describe, expect, it } from "vitest";
import { validateCaseStudy } from "../src/index.js";

const filled = {
  startingCondition: "High engagement webinars",
  relevantContext: "Consultants selling education",
  previousAttempts: "More content and urgency",
  oldDiagnosis: "Need more persuasion",
  newDiagnosis: "Missing recognition of frame",
  intervention: "Contrast diagnosis presentation",
  resultAndLimitations: "Applications up; still capacity-limited",
};

describe("case study", () => {
  it("draft ok with warnings on empty defaults", () => {
    const draft = validateCaseStudy({}, { mode: "draft" });
    expect(draft.ok).toBe(true);
    if (draft.ok) {
      expect((draft.warnings?.length ?? 0) > 0).toBe(true);
    }
  });

  it("strict fails on empty defaults", () => {
    const strict = validateCaseStudy({}, { mode: "strict" });
    expect(strict.ok).toBe(false);
  });

  it("filled case study passes strict", () => {
    const result = validateCaseStudy(filled, { mode: "strict" });
    expect(result.ok).toBe(true);
  });

  it("wrong-type field is SCHEMA failure", () => {
    const result = validateCaseStudy(
      { ...filled, startingCondition: 42 },
      { mode: "draft" },
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.some((i) => i.code === "SCHEMA")).toBe(true);
    }
  });
});
