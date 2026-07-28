import { describe, expect, it } from "vitest";
import { diagnoseEarliestBreak } from "../src/index.js";

describe("step12", () => {
  it("earliest weak Mechanism with upstream ok → Mechanism", () => {
    const result = diagnoseEarliestBreak({
      sequence: "repair",
      stages: {
        recognition: "ok",
        contradiction: "ok",
        mechanism: "weak",
        proof: "weak",
      },
    });
    expect(result.ok && result.value).toEqual({ stage: "mechanism" });
  });
});
