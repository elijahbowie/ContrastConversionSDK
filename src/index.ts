// Result / shared
export type {
  ConfidenceLevel,
  Issue,
  IssueCode,
  Result,
  ValidateOptions,
} from "./result.js";
export { ok, err } from "./result.js";

// Catalogs
export { STEPS } from "./catalogs/steps.js";
export { FRAMEWORKS, JOURNEY_STAGES, SPINE_SECTIONS, SKELETON_SECTIONS } from "./catalogs/frameworks.js";
export { PRESENTATION_MOVEMENTS } from "./catalogs/movements.js";
export { NINE_UNCERTAINTIES, EVIDENCE_MATRIX } from "./catalogs/uncertainties.js";
export type { EvidenceMatrixId, UncertaintyId } from "./catalogs/uncertainties.js";
export {
  EVIDENCE_HIERARCHY_BUILDER,
  PROOF_LADDER_SYSTEM,
} from "./catalogs/evidence.js";
export { FUNNEL_FAILURES } from "./catalogs/funnel-failures.js";
export type { FunnelFailureId } from "./catalogs/funnel-failures.js";
export {
  OFFER_READINESS_CRITERIA,
  OFFER_READINESS_BANDS,
} from "./catalogs/offer-readiness.js";
export type { OfferReadinessBand, OfferReadinessKey } from "./catalogs/offer-readiness.js";
export {
  BELIEF_SHIFT_DIMENSIONS,
  BELIEF_SHIFT_BANDS,
  PILOT_AUDIENCE_SIZE,
} from "./catalogs/belief-shift.js";
export type { BeliefShiftBand, BeliefShiftDim } from "./catalogs/belief-shift.js";
export {
  EARLIEST_BREAK_REPAIR,
  EARLIEST_BREAK_DIAGNOSTIC,
} from "./catalogs/earliest-break.js";
export type {
  RepairStage,
  DiagnosticStage,
  StageHealth,
} from "./catalogs/earliest-break.js";
export {
  PRESENTATION_FORMATS,
  FORMAT_PRIORITY_RULES,
  RULE_LABELS,
} from "./catalogs/formats.js";
export type { PresentationFormat, FormatSelectionInput } from "./catalogs/formats.js";
export { CONFIDENCE_DEFINITIONS } from "./catalogs/confidence.js";

// Schemas + types
export {
  ConfidenceLevelSchema,
  PresentationFormatSchema,
  CausalChainSchema,
  ProofAssetSchema,
  OfferReadinessScoresSchema,
  BeliefShiftScoresSchema,
  FrameToOfferBridgeSchema,
  CaseStudySchema,
  EthicalTestAnswersSchema,
} from "./schemas/common.js";
export type {
  CausalChain,
  ProofAsset,
  OfferReadinessScores,
  BeliefShiftScores,
  FrameToOfferBridge,
  CaseStudy,
  EthicalTestAnswers,
} from "./schemas/common.js";

export { ToleratedRealitySchema } from "./schemas/step01.js";
export type { ToleratedReality } from "./schemas/step01.js";
export { MechanismDiagnosisSchema } from "./schemas/step02.js";
export type { MechanismDiagnosis } from "./schemas/step02.js";
export { CentralFrameThesisSchema } from "./schemas/step03.js";
export type { CentralFrameThesis } from "./schemas/step03.js";
export { ContrastProofChainSchema } from "./schemas/step04.js";
export type { ContrastProofChain } from "./schemas/step04.js";
export { AudienceJourneySchema } from "./schemas/step05.js";
export type { AudienceJourney } from "./schemas/step05.js";
export { ContrastAssetsSchema } from "./schemas/step06.js";
export type { ContrastAssets } from "./schemas/step06.js";
export { PresentationSkeletonSchema } from "./schemas/step07.js";
export type { PresentationSkeleton, SlideMapEntry } from "./schemas/step07.js";
export { SpokenArgumentSchema } from "./schemas/step08.js";
export type { SpokenArgument } from "./schemas/step08.js";
export { VisualPlanSchema } from "./schemas/step09.js";
export type { VisualPlan, VisualSlidePlan } from "./schemas/step09.js";
export { OfferSchema } from "./schemas/step10.js";
export type { Offer } from "./schemas/step10.js";
export { ValidationRecordSchema } from "./schemas/step11.js";
export type { ValidationRecord } from "./schemas/step11.js";
export { OptimizationRecordSchema } from "./schemas/step12.js";
export type { OptimizationRecord } from "./schemas/step12.js";
export { ScaleBriefSchema } from "./schemas/step13.js";
export type { ScaleBrief } from "./schemas/step13.js";
export { FulfillmentFeedbackSchema } from "./schemas/step14.js";
export type { FulfillmentFeedback } from "./schemas/step14.js";
export { PresentationProjectSchema } from "./schemas/project.js";
export type { PresentationProject } from "./schemas/project.js";

// Step helpers
export {
  createToleratedReality,
  validateToleratedReality,
  assertCorePresentationReady,
} from "./steps/step01.js";
export {
  createMechanismDiagnosis,
  validateMechanismDiagnosis,
  scoreMechanism,
} from "./steps/step02.js";
export {
  createCentralFrameThesis,
  validateCentralFrameThesis,
  scoreThesis,
} from "./steps/step03.js";
export {
  createContrastProofChain,
  validateContrastProofChain,
} from "./steps/step04.js";
export {
  createAudienceJourney,
  validateAudienceJourney,
} from "./steps/step05.js";
export {
  createContrastAssets,
  validateContrastAssets,
} from "./steps/step06.js";
export {
  createPresentationSkeleton,
  validatePresentationSkeleton,
} from "./steps/step07.js";
export {
  createSpokenArgument,
  validateSpokenArgument,
} from "./steps/step08.js";
export { createVisualPlan, validateVisualPlan } from "./steps/step09.js";
export { createOffer, validateOffer } from "./steps/step10.js";
export {
  createValidationRecord,
  validateValidationRecord,
  scoreBeliefShift,
} from "./steps/step11.js";
export {
  createOptimizationRecord,
  validateOptimizationRecord,
  diagnoseEarliestBreak,
} from "./steps/step12.js";
export { createScaleBrief, validateScaleBrief } from "./steps/step13.js";
export {
  createFulfillmentFeedback,
  validateFulfillmentFeedback,
  classifyOutcomePattern,
} from "./steps/step14.js";
export type { OutcomePattern } from "./steps/step14.js";

// System / project
export { scoreOfferReadiness } from "./system/offer-readiness.js";
export { getPresentationMovements } from "./system/movements.js";
export { lookupEvidenceMatrix } from "./system/evidence-map.js";
export { diagnoseFunnelFailure } from "./system/funnel.js";
export { evaluateEconomicComparison } from "./system/economics.js";
export { evaluateEthicalTests } from "./system/ethics.js";
export {
  buildFrameToOfferBridge,
  validateCaseStudy,
} from "./system/frame-bridge.js";
export {
  selectPresentationFormat,
  FormatSelectionInputSchema,
} from "./system/formats.js";
export { EconomicComparisonInputSchema } from "./schemas/system.js";
export { createProject } from "./project/create.js";
export { serializeProject, parseProject } from "./project/serialize.js";
export { validateProject, STEP_VALIDATORS } from "./project/validate.js";
export type { ProjectValidationValue } from "./project/validate.js";
export { STEP_CREATORS } from "./project/creators.js";
export {
  resolveProjectKey,
  setProjectStep,
  getProjectProgress,
  validateProjectStep,
} from "./project/workflow.js";
export type { Progress, ProjectStepKey } from "./project/workflow.js";
