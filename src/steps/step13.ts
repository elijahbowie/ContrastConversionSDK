import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkStringArray,
  checkStringField,
  deepMergeCreate,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import { ScaleBriefSchema, type ScaleBrief } from "../schemas/step13.js";

const defaults = (): ScaleBrief => ScaleBriefSchema.parse({});

export function createScaleBrief(partial?: Partial<ScaleBrief>): ScaleBrief {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as ScaleBrief;
}

export function validateScaleBrief(
  doc: unknown,
  opts?: ValidateOptions,
): Result<ScaleBrief> {
  const parsed = ScaleBriefSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("coreThesis", value.coreThesis, mode, issues);
  checkStringField(
    "nonNegotiableMechanism",
    value.nonNegotiableMechanism,
    mode,
    issues,
  );
  if (value.governingLines.length !== 3) {
    issues.push({
      path: "governingLines",
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `governingLines must have length 3, got ${value.governingLines.length}`,
      severity: mode === "strict" ? "error" : "warning",
    });
  } else {
    value.governingLines.forEach((item, i) => {
      checkStringField(`governingLines[${i}]`, item, mode, issues);
    });
  }
  checkStringArray("coreModules", value.coreModules, mode, issues, {
    exact: 5,
  });
  checkStringArray("formatsToCreate", value.formatsToCreate, mode, issues, {
    exact: 3,
  });
  checkStringField(
    "approvedAdaptations",
    value.approvedAdaptations,
    mode,
    issues,
  );
  checkStringArray(
    "elementsThatMustNotChange",
    value.elementsThatMustNotChange,
    mode,
    issues,
    { min: 1 },
  );
  checkStringField(
    "facilitationStandards",
    value.facilitationStandards,
    mode,
    issues,
  );
  checkStringField(
    "versionControlSystem",
    value.versionControlSystem,
    mode,
    issues,
  );
  checkStringField("qualityOwner", value.qualityOwner, mode, issues);

  return finalizeResult(value, issues);
}
