import type { PresentationProject } from "../schemas/project.js";
import { createToleratedReality } from "../steps/step01.js";
import { createMechanismDiagnosis } from "../steps/step02.js";
import { createCentralFrameThesis } from "../steps/step03.js";
import { createContrastProofChain } from "../steps/step04.js";
import { createAudienceJourney } from "../steps/step05.js";
import { createContrastAssets } from "../steps/step06.js";
import { createPresentationSkeleton } from "../steps/step07.js";
import { createSpokenArgument } from "../steps/step08.js";
import { createVisualPlan } from "../steps/step09.js";
import { createOffer } from "../steps/step10.js";
import { createValidationRecord } from "../steps/step11.js";
import { createOptimizationRecord } from "../steps/step12.js";
import { createScaleBrief } from "../steps/step13.js";
import { createFulfillmentFeedback } from "../steps/step14.js";

type StepDocs = PresentationProject["steps"];

export const STEP_CREATORS: {
  [K in keyof StepDocs]-?: (
    partial?: Partial<NonNullable<StepDocs[K]>>,
  ) => NonNullable<StepDocs[K]>;
} = {
  toleratedReality: createToleratedReality,
  mechanismDiagnosis: createMechanismDiagnosis,
  centralFrameThesis: createCentralFrameThesis,
  proofChain: createContrastProofChain,
  audienceJourney: createAudienceJourney,
  contrastAssets: createContrastAssets,
  skeleton: createPresentationSkeleton,
  spokenArgument: createSpokenArgument,
  visualPlan: createVisualPlan,
  offer: createOffer,
  validation: createValidationRecord,
  optimization: createOptimizationRecord,
  scale: createScaleBrief,
  fulfillment: createFulfillmentFeedback,
};
