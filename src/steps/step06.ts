import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkStringField,
  checkWordCountWarning,
  deepMergeCreate,
  finalizeResult,
  getMode,
  isEmptyString,
  zodToIssues,
} from "../result.js";
import type { ProofAsset } from "../schemas/common.js";
import {
  ContrastAssetsSchema,
  type ContrastAssets,
} from "../schemas/step06.js";
import { checkCausalChain } from "./causal.js";

const defaults = (): ContrastAssets => ContrastAssetsSchema.parse({});

export function createContrastAssets(
  partial?: Partial<ContrastAssets>,
): ContrastAssets {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as ContrastAssets;
}

function checkProofAsset(
  path: string,
  asset: ProofAsset | undefined,
  mode: "strict" | "draft",
  issues: Issue[],
): boolean {
  if (asset === undefined) return false;
  const fields: (keyof ProofAsset)[] = [
    "title",
    "before",
    "oldDiagnosis",
    "mechanism",
    "intervention",
    "result",
    "conditionsOrLimitations",
    "job",
  ];
  for (const field of fields) {
    checkStringField(`${path}.${field}`, asset[field], mode, issues);
  }
  return true;
}

export function validateContrastAssets(
  doc: unknown,
  opts?: ValidateOptions,
): Result<ContrastAssets> {
  const parsed = ContrastAssetsSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("recognitionScene", value.recognitionScene, mode, issues);
  value.exactAudienceLanguage.forEach((item, i) => {
    checkStringField(`exactAudienceLanguage[${i}]`, item, mode, issues);
  });
  checkStringField("anchorContrast", value.anchorContrast, mode, issues);
  checkStringField("importantLimitation", value.importantLimitation, mode, issues);
  checkStringField("anchorNumber", value.anchorNumber, mode, issues);
  checkCausalChain("mechanismChain", value.mechanismChain, mode, issues);
  checkCausalChain("replacementChain", value.replacementChain, mode, issues);
  checkStringField("diagnosisLine", value.diagnosisLine, mode, issues);
  checkStringField("mechanismLine", value.mechanismLine, mode, issues);
  checkStringField("solutionLine", value.solutionLine, mode, issues);
  checkWordCountWarning("diagnosisLine", value.diagnosisLine, issues);
  checkWordCountWarning("mechanismLine", value.mechanismLine, issues);
  checkWordCountWarning("solutionLine", value.solutionLine, issues);

  checkStringField(
    "decisionContrast.continue",
    value.decisionContrast.continue,
    mode,
    issues,
  );
  checkStringField(
    "decisionContrast.buildIndependently",
    value.decisionContrast.buildIndependently,
    mode,
    issues,
  );
  checkStringField(
    "decisionContrast.useGuided",
    value.decisionContrast.useGuided,
    mode,
    issues,
  );

  let presentCount = 0;
  for (let i = 0; i < value.proofAssets.length; i++) {
    const asset = value.proofAssets[i];
    if (asset === undefined || asset === null) continue;
    // Treat all-empty optional slots as absent
    const allEmpty = [
      asset.title,
      asset.before,
      asset.oldDiagnosis,
      asset.mechanism,
      asset.intervention,
      asset.result,
      asset.conditionsOrLimitations,
      asset.job,
    ].every(isEmptyString);
    if (allEmpty) continue;
    if (checkProofAsset(`proofAssets[${i}]`, asset, mode, issues)) {
      presentCount++;
    }
  }
  if (presentCount < 1) {
    issues.push({
      path: "proofAssets",
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: "At least one proof asset is required",
      severity: mode === "strict" ? "error" : "warning",
    });
  }

  return finalizeResult(value, issues);
}
