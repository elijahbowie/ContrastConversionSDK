import { describe, expect, it } from "vitest";
import {
  PRESENTATION_MOVEMENTS,
  getPresentationMovements,
} from "../src/index.js";

describe("movements", () => {
  it("length 14 + exact order", () => {
    expect(PRESENTATION_MOVEMENTS).toHaveLength(14);
    expect([...PRESENTATION_MOVEMENTS]).toEqual([
      "Recognition",
      "Stakes",
      "Category Transplant",
      "Scale Collapse",
      "Response Mismatch",
      "Outsider's Eye",
      "Function Extraction",
      "Hidden Belief and Failed Attempts",
      "The New Diagnosis",
      "The Mechanism",
      "The Method Map",
      "Proof",
      "Offer and Fit",
      "Decision",
    ]);
    const r = getPresentationMovements();
    expect(r.ok && r.value).toBe(PRESENTATION_MOVEMENTS);
  });
});
