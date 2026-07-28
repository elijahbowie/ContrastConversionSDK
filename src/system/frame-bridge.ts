import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkStringField,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import {
  CaseStudySchema,
  FrameToOfferBridgeSchema,
  type CaseStudy,
  type FrameToOfferBridge,
} from "../schemas/common.js";

export function buildFrameToOfferBridge(
  slots: unknown,
  opts?: ValidateOptions,
): Result<FrameToOfferBridge> {
  const parsed = FrameToOfferBridgeSchema.safeParse(slots);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField(
    "currentInterpretation",
    value.currentInterpretation,
    mode,
    issues,
  );
  checkStringField("leadsToAttempts", value.leadsToAttempts, mode, issues);
  checkStringField(
    "improvesButCannotResolve.improves",
    value.improvesButCannotResolve.improves,
    mode,
    issues,
  );
  checkStringField(
    "improvesButCannotResolve.cannotResolve",
    value.improvesButCannotResolve.cannotResolve,
    mode,
    issues,
  );
  checkStringField(
    "improvesButCannotResolve.because",
    value.improvesButCannotResolve.because,
    mode,
    issues,
  );
  checkStringField("functionalReframe", value.functionalReframe, mode, issues);
  checkStringField("solutionMust", value.solutionMust, mode, issues);
  checkStringField(
    "methodDesignedAround",
    value.methodDesignedAround,
    mode,
    issues,
  );

  return finalizeResult(value, issues);
}

export function validateCaseStudy(
  doc: unknown,
  opts?: ValidateOptions,
): Result<CaseStudy> {
  const parsed = CaseStudySchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];
  const fields: [string, string][] = [
    ["startingCondition", value.startingCondition],
    ["relevantContext", value.relevantContext],
    ["previousAttempts", value.previousAttempts],
    ["oldDiagnosis", value.oldDiagnosis],
    ["newDiagnosis", value.newDiagnosis],
    ["intervention", value.intervention],
    ["resultAndLimitations", value.resultAndLimitations],
  ];
  for (const [path, v] of fields) {
    checkStringField(path, v, mode, issues);
  }
  return finalizeResult(value, issues);
}

export type { CaseStudy, FrameToOfferBridge };
