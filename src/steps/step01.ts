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
  ToleratedRealitySchema,
  type ToleratedReality,
} from "../schemas/step01.js";

const defaults = (): ToleratedReality =>
  ToleratedRealitySchema.parse({});

export function createToleratedReality(
  partial?: Partial<ToleratedReality>,
): ToleratedReality {
  return deepMergeCreate(defaults() as Record<string, unknown>, partial as Partial<Record<string, unknown>>) as ToleratedReality;
}

export function validateToleratedReality(
  doc: unknown,
  opts?: ValidateOptions,
): Result<ToleratedReality> {
  const parsed = ToleratedRealitySchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("audience", value.audience, mode, issues);
  checkStringField("desiredResult", value.desiredResult, mode, issues);
  checkStringField("toleratedReality", value.toleratedReality, mode, issues);
  checkStringField("copingBehavior", value.copingBehavior, mode, issues);
  checkStringField("defaultExplanation", value.defaultExplanation, mode, issues);
  checkStringField("hiddenCost", value.hiddenCost, mode, issues);
  checkStringField(
    "preliminaryAlternativeDiagnosis.not",
    value.preliminaryAlternativeDiagnosis.not,
    mode,
    issues,
  );
  checkStringField(
    "preliminaryAlternativeDiagnosis.but",
    value.preliminaryAlternativeDiagnosis.but,
    mode,
    issues,
  );
  checkStringField("hypothesis", value.hypothesis, mode, issues);

  checkBooleanFlag("tests.frequency", value.tests.frequency, mode, issues);
  checkBooleanFlag("tests.recognition", value.tests.recognition, mode, issues);
  checkBooleanFlag("tests.cost", value.tests.cost, mode, issues);
  checkBooleanFlag("tests.normalization", value.tests.normalization, mode, issues);
  checkBooleanFlag(
    "tests.mechanismRelevance",
    value.tests.mechanismRelevance,
    mode,
    issues,
  );

  if (value.possibleCauses !== undefined) {
    checkStringArray("possibleCauses", value.possibleCauses, mode, issues, {
      min: 3,
    });
  }

  return finalizeResult(value, issues);
}

export function assertCorePresentationReady(
  reality: unknown,
  opts?: ValidateOptions,
): Result<ToleratedReality> {
  const validated = validateToleratedReality(reality, opts);
  if (!validated.ok) return validated;
  const issues: Issue[] = [...(validated.warnings ?? [])];
  if (validated.value.confidence !== "high") {
    issues.push({
      path: "confidence",
      code: "GATE_BLOCKED",
      message: "Core presentation requires confidence === high",
      severity: "error",
    });
  }
  return finalizeResult(validated.value, issues);
}
