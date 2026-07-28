import { describe, expect, it } from "vitest";
import {
  OfferReadinessScoresSchema,
  BeliefShiftScoresSchema,
  validateToleratedReality,
} from "../src/index.js";

describe("schema-bounds", () => {
  it("readiness dim 3 → SCHEMA", () => {
    const r = OfferReadinessScoresSchema.safeParse({
      outcomeClarity: 3,
      buyerClarity: 0,
      problemRecognition: 0,
      deliveryStandardization: 0,
      scopeClarity: 0,
      mechanismExplainability: 0,
      proofQuality: 0,
      buyerSelfDiagnosis: 0,
      fulfillmentDependence: 0,
      riskReversal: 0,
    });
    expect(r.success).toBe(false);
  });

  it("belief-shift 0 or 6 → SCHEMA", () => {
    expect(
      BeliefShiftScoresSchema.safeParse({
        recognition: 0,
        relevance: 1,
        contradiction: 1,
        mechanism: 1,
        proof: 1,
        category: 1,
        possibility: 1,
        offerFit: 1,
        qualification: 1,
        decision: 1,
      }).success,
    ).toBe(false);
    expect(
      BeliefShiftScoresSchema.safeParse({
        recognition: 6,
        relevance: 1,
        contradiction: 1,
        mechanism: 1,
        proof: 1,
        category: 1,
        possibility: 1,
        offerFit: 1,
        qualification: 1,
        decision: 1,
      }).success,
    ).toBe(false);
  });

  it("empty string after trim fails strict emptiness", () => {
    const result = validateToleratedReality(
      {
        audience: "   ",
        desiredResult: "x",
        toleratedReality: "x",
        copingBehavior: "x",
        defaultExplanation: "x",
        hiddenCost: "x",
        preliminaryAlternativeDiagnosis: { not: "x", but: "y" },
        hypothesis: "x",
        tests: {
          frequency: true,
          recognition: true,
          cost: true,
          normalization: true,
          mechanismRelevance: true,
        },
        confidence: "high",
      },
      { mode: "strict" },
    );
    expect(result.ok).toBe(false);
  });
});
