import { describe, expect, it } from "vitest";
import {
  EARLIEST_BREAK_DIAGNOSTIC,
  EARLIEST_BREAK_REPAIR,
} from "../src/index.js";

describe("earliest-break-order", () => {
  it("repair length 7 + diagnostic length 14 deep-equal catalogs", () => {
    expect([...EARLIEST_BREAK_REPAIR]).toEqual([
      "recognition",
      "contradiction",
      "mechanism",
      "proof",
      "category",
      "offer",
      "decision",
    ]);
    expect([...EARLIEST_BREAK_DIAGNOSTIC]).toEqual([
      "audience_fit",
      "registration",
      "attendance",
      "recognition",
      "retention",
      "contradiction",
      "mechanism_acceptance",
      "new_category_acceptance",
      "offer_understanding",
      "application",
      "qualification",
      "enrollment",
      "fulfillment",
      "outcome",
    ]);
  });
});
