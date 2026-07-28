import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkStringField,
  checkWordCountWarning,
  deepMergeCreate,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import {
  SpokenArgumentSchema,
  type SpokenArgument,
} from "../schemas/step08.js";

const defaults = (): SpokenArgument => SpokenArgumentSchema.parse({});

export function createSpokenArgument(
  partial?: Partial<SpokenArgument>,
): SpokenArgument {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as SpokenArgument;
}

export function validateSpokenArgument(
  doc: unknown,
  opts?: ValidateOptions,
): Result<SpokenArgument> {
  const parsed = SpokenArgumentSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  const fields: [string, string][] = [
    ["presentationOpening", value.presentationOpening],
    ["recognitionStoryOrScene", value.recognitionStoryOrScene],
    ["mainContradiction", value.mainContradiction],
    ["oldExplanation", value.oldExplanation],
    ["mechanismReveal", value.mechanismReveal],
    ["mechanismExample", value.mechanismExample],
    ["governingLine", value.governingLine],
    ["newCategoryStatement", value.newCategoryStatement],
    ["methodExplanation", value.methodExplanation],
    ["caseStudyScript", value.caseStudyScript],
    ["audienceInteraction", value.audienceInteraction],
    ["decisionPathExplanation", value.decisionPathExplanation],
    ["offerBridge", value.offerBridge],
    ["qualificationLanguage", value.qualificationLanguage],
    ["investmentExplanation", value.investmentExplanation],
    ["closingInvitation", value.closingInvitation],
    ["finalGoverningLine", value.finalGoverningLine],
  ];
  for (const [path, v] of fields) {
    checkStringField(path, v, mode, issues);
  }
  checkWordCountWarning("governingLine", value.governingLine, issues);
  checkWordCountWarning("finalGoverningLine", value.finalGoverningLine, issues);

  return finalizeResult(value, issues);
}
