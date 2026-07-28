import { describe, expect, it } from "vitest";
import { diagnoseEarliestBreak } from "../src/index.js";

describe("diagnose-break", () => {
  it("repair sequence finds first weak", () => {
    const r = diagnoseEarliestBreak({
      sequence: "repair",
      stages: { recognition: "ok", contradiction: "weak", mechanism: "weak" },
    });
    expect(r.ok && r.value).toEqual({ stage: "contradiction" });
  });

  it("diagnostic sequence", () => {
    const r = diagnoseEarliestBreak({
      sequence: "diagnostic",
      stages: {
        audience_fit: "ok",
        registration: "unknown",
        attendance: "weak",
      },
    });
    expect(r.ok && r.value).toEqual({ stage: "attendance" });
  });

  it("unknown ignored; null when all ok", () => {
    const r = diagnoseEarliestBreak({
      sequence: "repair",
      stages: {
        recognition: "ok",
        contradiction: "unknown",
        mechanism: "ok",
        proof: "ok",
        category: "ok",
        offer: "ok",
        decision: "ok",
      },
    });
    expect(r.ok && r.value).toBeNull();
  });
});
