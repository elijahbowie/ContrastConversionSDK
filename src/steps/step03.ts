import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkBooleanFlag,
  checkStringField,
  checkWordCountWarning,
  deepMergeCreate,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import {
  CentralFrameThesisSchema,
  type CentralFrameThesis,
} from "../schemas/step03.js";

const defaults = (): CentralFrameThesis => CentralFrameThesisSchema.parse({});

export function createCentralFrameThesis(
  partial?: Partial<CentralFrameThesis>,
): CentralFrameThesis {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as CentralFrameThesis;
}

export function scoreThesis(
  doc: unknown,
): Result<{ passed: number; total: 7; allPassed: boolean }> {
  const parsed = CentralFrameThesisSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const t = parsed.data.thesisTests;
  const flags = [
    t.specific,
    t.meaningfullyDifferent,
    t.supported,
    t.causal,
    t.actionable,
    t.aligned,
    t.compressible,
  ];
  const passed = flags.filter((f) => f === true).length;
  return {
    ok: true,
    value: { passed, total: 7, allPassed: passed === 7 },
  };
}

export function validateCentralFrameThesis(
  doc: unknown,
  opts?: ValidateOptions,
): Result<CentralFrameThesis> {
  const parsed = CentralFrameThesisSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  const stringFields: [string, string][] = [
    ["oldFrame", value.oldFrame],
    ["expectedRealityIfCorrect", value.expectedRealityIfCorrect],
    ["contradictingEvidence", value.contradictingEvidence],
    ["betterMechanism", value.betterMechanism],
    ["newFrame", value.newFrame],
    ["newSolutionCategory", value.newSolutionCategory],
    ["centralThesis", value.centralThesis],
    ["governingLine", value.governingLine],
    ["thesisLadder.fullExplanation", value.thesisLadder.fullExplanation],
    ["thesisLadder.coreArgument", value.thesisLadder.coreArgument],
    ["thesisLadder.centralThesis", value.thesisLadder.centralThesis],
    ["thesisLadder.governingLine", value.thesisLadder.governingLine],
  ];
  for (const [path, v] of stringFields) {
    checkStringField(path, v, mode, issues);
  }

  checkBooleanFlag("thesisTests.specific", value.thesisTests.specific, mode, issues);
  checkBooleanFlag(
    "thesisTests.meaningfullyDifferent",
    value.thesisTests.meaningfullyDifferent,
    mode,
    issues,
  );
  checkBooleanFlag("thesisTests.supported", value.thesisTests.supported, mode, issues);
  checkBooleanFlag("thesisTests.causal", value.thesisTests.causal, mode, issues);
  checkBooleanFlag(
    "thesisTests.actionable",
    value.thesisTests.actionable,
    mode,
    issues,
  );
  checkBooleanFlag("thesisTests.aligned", value.thesisTests.aligned, mode, issues);
  checkBooleanFlag(
    "thesisTests.compressible",
    value.thesisTests.compressible,
    mode,
    issues,
  );

  checkWordCountWarning("governingLine", value.governingLine, issues);
  checkWordCountWarning(
    "thesisLadder.governingLine",
    value.thesisLadder.governingLine,
    issues,
  );

  if (mode === "strict") {
    const score = scoreThesis(value);
    if (score.ok && !score.value.allPassed) {
      issues.push({
        path: "thesisTests",
        code: "CHECK_FAILED",
        message: `Thesis tests ${score.value.passed}/7 passed; all 7 required`,
        severity: "error",
      });
    }
  }

  return finalizeResult(value, issues);
}
