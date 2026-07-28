import { describe, expect, it } from "vitest";
import {
  evaluateEconomicComparison,
  evaluateEthicalTests,
} from "../src/index.js";

describe("economics-ethics", () => {
  it("sums sides correctly", () => {
    const r = evaluateEconomicComparison({
      currentCost: 10,
      continuedCost: 20,
      opportunityCost: 30,
      interventionCost: 5,
      implementationBurden: 5,
      residualRisk: 5,
    });
    expect(r.ok && r.value).toEqual({
      statusQuoTotal: 60,
      interventionTotal: 15,
      delta: 45,
    });
  });

  it("4/4 ethical ok", () => {
    const r = evaluateEthicalTests({
      morningAfter: true,
      symmetry: true,
      direction: true,
      fulfillment: true,
    });
    expect(r.ok && r.value).toEqual({
      passed: 4,
      total: 4,
      allPassed: true,
    });
  });
});
