export type OfferReadinessBand =
  | "no_call"
  | "hybrid"
  | "education_consult"
  | "not_ready";

export const OFFER_READINESS_CRITERIA = {
  outcomeClarity: {
    0: "Vague",
    1: "Partly defined",
    2: "Specific and observable",
  },
  buyerClarity: {
    0: "Broad market",
    1: "Several segments",
    2: "Clearly defined buyer",
  },
  problemRecognition: {
    0: "Requires education",
    1: "Partly recognized",
    2: "Already experienced",
  },
  deliveryStandardization: {
    0: "Fully custom",
    1: "Modular",
    2: "Productized",
  },
  scopeClarity: {
    0: "Negotiated",
    1: "Some variation",
    2: "Defined",
  },
  mechanismExplainability: {
    0: "Opaque",
    1: "Partly clear",
    2: "Easily demonstrated",
  },
  proofQuality: {
    0: "Minimal",
    1: "General proof",
    2: "Relevant, specific proof",
  },
  buyerSelfDiagnosis: {
    0: "Difficult",
    1: "Possible with help",
    2: "Straightforward",
  },
  fulfillmentDependence: {
    0: "Many unknowns",
    1: "Some dependencies",
    2: "Controlled process",
  },
  riskReversal: {
    0: "Limited",
    1: "Partial",
    2: "Clear and credible",
  },
} as const;

export type OfferReadinessKey = keyof typeof OFFER_READINESS_CRITERIA;

export const OFFER_READINESS_BANDS = [
  {
    min: 17,
    max: 20,
    band: "no_call" as const,
    recommendation: "Strong candidate for no-call sales.",
  },
  {
    min: 13,
    max: 16,
    band: "hybrid" as const,
    recommendation: "Hybrid system recommended.",
  },
  {
    min: 9,
    max: 12,
    band: "education_consult" as const,
    recommendation:
      "Use methodology for education/qualification; retain consultation.",
  },
  {
    min: 0,
    max: 8,
    band: "not_ready" as const,
    recommendation: "Improve or productize offer before removing calls.",
  },
] as const;
