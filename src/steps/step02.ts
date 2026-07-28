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
  MechanismDiagnosisSchema,
  type MechanismDiagnosis,
} from "../schemas/step02.js";
import { checkCausalChain } from "./causal.js";

const defaults = (): MechanismDiagnosis => MechanismDiagnosisSchema.parse({});

export function createMechanismDiagnosis(
  partial?: Partial<MechanismDiagnosis>,
): MechanismDiagnosis {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as MechanismDiagnosis;
}

export function scoreMechanism(
  doc: unknown,
): Result<{ passed: number; total: 6; allPassed: boolean }> {
  const parsed = MechanismDiagnosisSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const t = parsed.data.mechanismTests;
  const flags = [
    t.explanatoryPower,
    t.repetition,
    t.failedAttemptFit,
    t.evidence,
    t.actionability,
    t.offerAlignment,
  ];
  const passed = flags.filter((f) => f === true).length;
  return {
    ok: true,
    value: { passed, total: 6, allPassed: passed === 6 },
  };
}

export function validateMechanismDiagnosis(
  doc: unknown,
  opts?: ValidateOptions,
): Result<MechanismDiagnosis> {
  const parsed = MechanismDiagnosisSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField(
    "validatedToleratedReality",
    value.validatedToleratedReality,
    mode,
    issues,
  );
  checkStringField(
    "currentCopingBehavior",
    value.currentCopingBehavior,
    mode,
    issues,
  );
  checkStringField("defaultDiagnosis", value.defaultDiagnosis, mode, issues);
  checkStringField(
    "evidenceAgainstDiagnosis.ifExpected",
    value.evidenceAgainstDiagnosis.ifExpected,
    mode,
    issues,
  );
  checkStringField(
    "evidenceAgainstDiagnosis.insteadObserve",
    value.evidenceAgainstDiagnosis.insteadObserve,
    mode,
    issues,
  );
  checkStringArray("competingMechanisms", value.competingMechanisms, mode, issues, {
    min: 5,
  });
  checkStringField(
    "bestSupportedMechanism",
    value.bestSupportedMechanism,
    mode,
    issues,
  );
  checkCausalChain("causalChain", value.causalChain, mode, issues);
  checkStringField("leveragePoint", value.leveragePoint, mode, issues);

  checkBooleanFlag(
    "mechanismTests.explanatoryPower",
    value.mechanismTests.explanatoryPower,
    mode,
    issues,
  );
  checkBooleanFlag(
    "mechanismTests.repetition",
    value.mechanismTests.repetition,
    mode,
    issues,
  );
  checkBooleanFlag(
    "mechanismTests.failedAttemptFit",
    value.mechanismTests.failedAttemptFit,
    mode,
    issues,
  );
  checkBooleanFlag(
    "mechanismTests.evidence",
    value.mechanismTests.evidence,
    mode,
    issues,
  );
  checkBooleanFlag(
    "mechanismTests.actionability",
    value.mechanismTests.actionability,
    mode,
    issues,
  );
  checkBooleanFlag(
    "mechanismTests.offerAlignment",
    value.mechanismTests.offerAlignment,
    mode,
    issues,
  );

  if (mode === "strict") {
    const score = scoreMechanism(value);
    if (score.ok && !score.value.allPassed) {
      issues.push({
        path: "mechanismTests",
        code: "CHECK_FAILED",
        message: `Mechanism tests ${score.value.passed}/6 passed; all 6 required`,
        severity: "error",
      });
    }
  }

  return finalizeResult(value, issues);
}
