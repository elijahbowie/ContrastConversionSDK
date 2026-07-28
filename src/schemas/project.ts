import { z } from "zod";
import { Iso8601InstantSchema } from "./common.js";
import { ToleratedRealitySchema } from "./step01.js";
import { MechanismDiagnosisSchema } from "./step02.js";
import { CentralFrameThesisSchema } from "./step03.js";
import { ContrastProofChainSchema } from "./step04.js";
import { AudienceJourneySchema } from "./step05.js";
import { ContrastAssetsSchema } from "./step06.js";
import { PresentationSkeletonSchema } from "./step07.js";
import { SpokenArgumentSchema } from "./step08.js";
import { VisualPlanSchema } from "./step09.js";
import { OfferSchema } from "./step10.js";
import { ValidationRecordSchema } from "./step11.js";
import { OptimizationRecordSchema } from "./step12.js";
import { ScaleBriefSchema } from "./step13.js";
import { FulfillmentFeedbackSchema } from "./step14.js";
import { SystemBlockSchema } from "./system.js";

export const PresentationProjectSchema = z.object({
  schemaVersion: z.literal(1),
  meta: z.object({
    name: z.string(),
    createdAt: Iso8601InstantSchema,
    updatedAt: Iso8601InstantSchema,
  }),
  steps: z.object({
    toleratedReality: ToleratedRealitySchema.optional(),
    mechanismDiagnosis: MechanismDiagnosisSchema.optional(),
    centralFrameThesis: CentralFrameThesisSchema.optional(),
    proofChain: ContrastProofChainSchema.optional(),
    audienceJourney: AudienceJourneySchema.optional(),
    contrastAssets: ContrastAssetsSchema.optional(),
    skeleton: PresentationSkeletonSchema.optional(),
    spokenArgument: SpokenArgumentSchema.optional(),
    visualPlan: VisualPlanSchema.optional(),
    offer: OfferSchema.optional(),
    validation: ValidationRecordSchema.optional(),
    optimization: OptimizationRecordSchema.optional(),
    scale: ScaleBriefSchema.optional(),
    fulfillment: FulfillmentFeedbackSchema.optional(),
  }),
  system: SystemBlockSchema.optional(),
});

export type PresentationProject = z.infer<typeof PresentationProjectSchema>;
