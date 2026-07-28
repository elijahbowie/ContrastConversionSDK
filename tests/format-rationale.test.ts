import { describe, expect, it } from "vitest";
import {
  RULE_LABELS,
  selectPresentationFormat,
  type FormatSelectionInput,
} from "../src/index.js";

const base: FormatSelectionInput = {
  beliefChangeRequired: "moderate",
  trustRequired: "moderate",
  implementationBeforeSale: false,
  offerComplexity: "moderate",
  audienceWarmth: "warm",
  goal: "convert",
};

describe("format-rationale", () => {
  it("rationale strings equal Matched rule N: label", () => {
    const r = selectPresentationFormat({ ...base, goal: "ascend" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.rationale[0]).toBe(
        `Matched rule 1: ${RULE_LABELS[1]}`,
      );
    }
  });
});
