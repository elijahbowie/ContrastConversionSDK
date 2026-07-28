import { z } from "zod";
import { PRESENTATION_FORMATS } from "../catalogs/formats.js";
import { BELIEF_SHIFT_DIMENSIONS } from "../catalogs/belief-shift.js";

export const ConfidenceLevelSchema = z.enum(["low", "medium", "high"]);
export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>;

export const PresentationFormatSchema = z.enum(PRESENTATION_FORMATS);
export type PresentationFormat = z.infer<typeof PresentationFormatSchema>;

/** Unified CausalChain for Steps 2, 4, 6. Length validated in validate*, not Zod. */
export const CausalChainSchema = z.object({
  stages: z.array(z.string().default("")).default([]),
});
export type CausalChain = z.infer<typeof CausalChainSchema>;

/** Internal helper — not exported from package index. */
export function formatCausalChain(c: CausalChain): string {
  return c.stages.join(" → ");
}

export const ProofAssetSchema = z.object({
  title: z.string().default(""),
  before: z.string().default(""),
  oldDiagnosis: z.string().default(""),
  mechanism: z.string().default(""),
  intervention: z.string().default(""),
  result: z.string().default(""),
  conditionsOrLimitations: z.string().default(""),
  job: z.string().default(""),
});
export type ProofAsset = z.infer<typeof ProofAssetSchema>;

export const OfferReadinessScoreValueSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
]);

export const OfferReadinessScoresSchema = z.object({
  outcomeClarity: OfferReadinessScoreValueSchema,
  buyerClarity: OfferReadinessScoreValueSchema,
  problemRecognition: OfferReadinessScoreValueSchema,
  deliveryStandardization: OfferReadinessScoreValueSchema,
  scopeClarity: OfferReadinessScoreValueSchema,
  mechanismExplainability: OfferReadinessScoreValueSchema,
  proofQuality: OfferReadinessScoreValueSchema,
  buyerSelfDiagnosis: OfferReadinessScoreValueSchema,
  fulfillmentDependence: OfferReadinessScoreValueSchema,
  riskReversal: OfferReadinessScoreValueSchema,
});
export type OfferReadinessScores = z.infer<typeof OfferReadinessScoresSchema>;

export const BeliefShiftDimScoreSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

export const BeliefShiftScoresSchema = z.object({
  recognition: BeliefShiftDimScoreSchema,
  relevance: BeliefShiftDimScoreSchema,
  contradiction: BeliefShiftDimScoreSchema,
  mechanism: BeliefShiftDimScoreSchema,
  proof: BeliefShiftDimScoreSchema,
  category: BeliefShiftDimScoreSchema,
  possibility: BeliefShiftDimScoreSchema,
  offerFit: BeliefShiftDimScoreSchema,
  qualification: BeliefShiftDimScoreSchema,
  decision: BeliefShiftDimScoreSchema,
});
export type BeliefShiftScores = z.infer<typeof BeliefShiftScoresSchema>;

export type BeliefShiftDim = (typeof BELIEF_SHIFT_DIMENSIONS)[number];

export const FrameToOfferBridgeSchema = z.object({
  currentInterpretation: z.string().default(""),
  leadsToAttempts: z.string().default(""),
  improvesButCannotResolve: z
    .object({
      improves: z.string().default(""),
      cannotResolve: z.string().default(""),
      because: z.string().default(""),
    })
    .prefault({}),
  functionalReframe: z.string().default(""),
  solutionMust: z.string().default(""),
  methodDesignedAround: z.string().default(""),
});
export type FrameToOfferBridge = z.infer<typeof FrameToOfferBridgeSchema>;

export const CaseStudySchema = z.object({
  startingCondition: z.string().default(""),
  relevantContext: z.string().default(""),
  previousAttempts: z.string().default(""),
  oldDiagnosis: z.string().default(""),
  newDiagnosis: z.string().default(""),
  intervention: z.string().default(""),
  resultAndLimitations: z.string().default(""),
});
export type CaseStudy = z.infer<typeof CaseStudySchema>;

export const EthicalTestAnswersSchema = z.object({
  morningAfter: z.boolean().optional(),
  symmetry: z.boolean().optional(),
  direction: z.boolean().optional(),
  fulfillment: z.boolean().optional(),
});
export type EthicalTestAnswers = z.infer<typeof EthicalTestAnswersSchema>;

export const Iso8601InstantSchema = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/,
    "Must be ISO-8601 instant",
  );
