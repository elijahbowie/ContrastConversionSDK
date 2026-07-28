import { describe, expect, it } from "vitest";
import { scoreOfferReadiness } from "../src/index.js";

const scores = (n: 0 | 1 | 2) => ({
  outcomeClarity: n,
  buyerClarity: n,
  problemRecognition: n,
  deliveryStandardization: n,
  scopeClarity: n,
  mechanismExplainability: n,
  proofQuality: n,
  buyerSelfDiagnosis: n,
  fulfillmentDependence: n,
  riskReversal: n,
});

describe("offer-readiness", () => {
  it("20 → no_call", () => {
    const r = scoreOfferReadiness(scores(2));
    expect(r.ok && r.value.total).toBe(20);
    expect(r.ok && r.value.band).toBe("no_call");
  });

  it("0 → not_ready", () => {
    const r = scoreOfferReadiness(scores(0));
    expect(r.ok && r.value.total).toBe(0);
    expect(r.ok && r.value.band).toBe("not_ready");
  });

  it("13–16 hybrid", () => {
    const mixed = {
      ...scores(1),
      outcomeClarity: 2,
      buyerClarity: 2,
      problemRecognition: 2,
    }; // 1*7 + 2*3 = 13
    const r = scoreOfferReadiness(mixed);
    expect(r.ok && r.value.total).toBe(13);
    expect(r.ok && r.value.band).toBe("hybrid");
  });

  it("boundary 9 → education_consult", () => {
    const mixed = {
      ...scores(0),
      outcomeClarity: 2,
      buyerClarity: 2,
      problemRecognition: 2,
      deliveryStandardization: 2,
      scopeClarity: 1,
    }; // 8+1=9
    const r = scoreOfferReadiness(mixed);
    expect(r.ok && r.value.total).toBe(9);
    expect(r.ok && r.value.band).toBe("education_consult");
  });

  it("boundary 17 → no_call", () => {
    const mixed = {
      ...scores(2),
      riskReversal: 0,
      fulfillmentDependence: 1,
    }; // 20 - 2 + 0 -1 wait: 8 dims at 2 = 16, plus 0 and 1 = 17
    // scores(2) is all 2s = 20. Set two dims lower:
    const s = scores(2);
    s.riskReversal = 0;
    s.fulfillmentDependence = 1; // 20 - 2 - 1 = 17? 2→0 is -2, 2→1 is -1 → 17
    const r = scoreOfferReadiness(s);
    expect(r.ok && r.value.total).toBe(17);
    expect(r.ok && r.value.band).toBe("no_call");
  });
});
