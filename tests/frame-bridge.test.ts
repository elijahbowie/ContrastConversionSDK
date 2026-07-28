import { describe, expect, it } from "vitest";
import { buildFrameToOfferBridge } from "../src/index.js";

describe("frame-bridge", () => {
  it("empty slot → fail", () => {
    const r = buildFrameToOfferBridge({
      currentInterpretation: "",
      leadsToAttempts: "try X",
      improvesButCannotResolve: {
        improves: "a",
        cannotResolve: "b",
        because: "c",
      },
      functionalReframe: "like Y",
      solutionMust: "do Z",
      methodDesignedAround: "method",
    });
    expect(r.ok).toBe(false);
  });

  it("full slots → ok", () => {
    const r = buildFrameToOfferBridge({
      currentInterpretation: "problem as X",
      leadsToAttempts: "try Y",
      improvesButCannotResolve: {
        improves: "a",
        cannotResolve: "b",
        because: "c",
      },
      functionalReframe: "like Z",
      solutionMust: "must do",
      methodDesignedAround: "our method",
    });
    expect(r.ok).toBe(true);
  });
});
