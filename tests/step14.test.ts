import { describe, expect, it } from "vitest";
import { classifyOutcomePattern } from "../src/index.js";

describe("step14", () => {
  it("classifies all 4 outcome pattern cells", () => {
    expect(
      classifyOutcomePattern({
        implementation: "high",
        outcome: "strong",
      }).ok &&
        classifyOutcomePattern({
          implementation: "high",
          outcome: "strong",
        }).value,
    ).toEqual({ pattern: "high_implementation_strong_outcome" });

    expect(
      classifyOutcomePattern({
        implementation: "high",
        outcome: "weak",
      }).ok &&
        classifyOutcomePattern({
          implementation: "high",
          outcome: "weak",
        }).value?.pattern,
    ).toBe("high_implementation_weak_outcome");

    expect(
      classifyOutcomePattern({
        implementation: "low",
        outcome: "strong",
      }).ok &&
        classifyOutcomePattern({
          implementation: "low",
          outcome: "strong",
        }).value?.pattern,
    ).toBe("low_implementation_strong_outcome");

    expect(
      classifyOutcomePattern({
        implementation: "low",
        outcome: "weak",
      }).ok &&
        classifyOutcomePattern({
          implementation: "low",
          outcome: "weak",
        }).value?.pattern,
    ).toBe("low_implementation_weak_outcome");
  });
});
