import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkBooleanFlag,
  checkStringArray,
  checkStringField,
  deepMergeCreate,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import {
  ContrastProofChainSchema,
  type ContrastProofChain,
} from "../schemas/step04.js";
import { checkCausalChain } from "./causal.js";

const defaults = (): ContrastProofChain => ContrastProofChainSchema.parse({});

export function createContrastProofChain(
  partial?: Partial<ContrastProofChain>,
): ContrastProofChain {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as ContrastProofChain;
}

export function validateContrastProofChain(
  doc: unknown,
  opts?: ValidateOptions,
): Result<ContrastProofChain> {
  const parsed = ContrastProofChainSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("centralThesis", value.centralThesis, mode, issues);
  checkStringArray("recognitionEvidence", value.recognitionEvidence, mode, issues, {
    min: 1,
  });
  checkStringField("oldFramePrediction", value.oldFramePrediction, mode, issues);
  checkStringField(
    "contradictingEvidence",
    value.contradictingEvidence,
    mode,
    issues,
  );
  checkCausalChain("mechanismChain", value.mechanismChain, mode, issues);
  checkStringField("patternProof", value.patternProof, mode, issues);
  checkStringField("caseProof", value.caseProof, mode, issues);
  checkStringField(
    "dataOrDemonstrationProof",
    value.dataOrDemonstrationProof,
    mode,
    issues,
  );
  checkStringField(
    "bestStructuralAnalogy",
    value.bestStructuralAnalogy,
    mode,
    issues,
  );
  checkStringField("importantDisanalogy", value.importantDisanalogy, mode, issues);
  checkStringField(
    "solutionImplication",
    value.solutionImplication,
    mode,
    issues,
  );
  checkStringField(
    "newSolutionCategory",
    value.newSolutionCategory,
    mode,
    issues,
  );

  checkBooleanFlag(
    "contrastCoverage.reality",
    value.contrastCoverage.reality,
    mode,
    issues,
  );
  checkBooleanFlag(
    "contrastCoverage.explanation",
    value.contrastCoverage.explanation,
    mode,
    issues,
  );
  checkBooleanFlag(
    "contrastCoverage.solution",
    value.contrastCoverage.solution,
    mode,
    issues,
  );

  return finalizeResult(value, issues);
}
