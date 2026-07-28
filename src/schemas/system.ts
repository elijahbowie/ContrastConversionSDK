import { z } from "zod";
import {
  CaseStudySchema,
  EthicalTestAnswersSchema,
  FrameToOfferBridgeSchema,
  OfferReadinessScoresSchema,
} from "./common.js";

export {
  CaseStudySchema,
  EthicalTestAnswersSchema,
  FrameToOfferBridgeSchema,
  OfferReadinessScoresSchema,
};

export const EconomicComparisonInputSchema = z.object({
  currentCost: z.number().finite(),
  continuedCost: z.number().finite(),
  opportunityCost: z.number().finite(),
  interventionCost: z.number().finite(),
  implementationBurden: z.number().finite(),
  residualRisk: z.number().finite(),
});

export type EconomicComparisonInput = z.infer<
  typeof EconomicComparisonInputSchema
>;

export const SystemBlockSchema = z.object({
  offerReadiness: OfferReadinessScoresSchema.optional(),
  ethicalTests: EthicalTestAnswersSchema.optional(),
  frameToOfferBridge: FrameToOfferBridgeSchema.optional(),
});

export type SystemBlock = z.infer<typeof SystemBlockSchema>;
