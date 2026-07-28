import { JOURNEY_STAGES } from "../catalogs/frameworks.js";
import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkStringField,
  deepMergeCreate,
  finalizeResult,
  getMode,
  isEmptyString,
  zodToIssues,
} from "../result.js";
import {
  AudienceJourneySchema,
  type AudienceJourney,
} from "../schemas/step05.js";

const defaults = (): AudienceJourney => AudienceJourneySchema.parse({});

export function createAudienceJourney(
  partial?: Partial<AudienceJourney>,
): AudienceJourney {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as AudienceJourney;
}

export function validateAudienceJourney(
  doc: unknown,
  opts?: ValidateOptions,
): Result<AudienceJourney> {
  const parsed = AudienceJourneySchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("startingBelief", value.startingBelief, mode, issues);
  checkStringField("recognitionMoment", value.recognitionMoment, mode, issues);
  checkStringField("coreContradiction", value.coreContradiction, mode, issues);
  checkStringField("oldBeliefToWeaken", value.oldBeliefToWeaken, mode, issues);
  checkStringField(
    "mechanismUnderstanding.cause",
    value.mechanismUnderstanding.cause,
    mode,
    issues,
  );
  checkStringField(
    "mechanismUnderstanding.effect",
    value.mechanismUnderstanding.effect,
    mode,
    issues,
  );
  checkStringField("newCategory", value.newCategory, mode, issues);
  checkStringField("proofRequired", value.proofRequired, mode, issues);
  checkStringField("preOfferBelief", value.preOfferBelief, mode, issues);
  checkStringField(
    "finalEmotionalState.shouldFeel",
    value.finalEmotionalState.shouldFeel,
    mode,
    issues,
  );
  checkStringField(
    "finalEmotionalState.notFeel",
    value.finalEmotionalState.notFeel,
    mode,
    issues,
  );

  if (value.decisionContrast.length !== 3) {
    issues.push({
      path: "decisionContrast",
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `decisionContrast must have length 3, got ${value.decisionContrast.length}`,
      severity: mode === "strict" ? "error" : "warning",
    });
  } else {
    value.decisionContrast.forEach((item, i) => {
      checkStringField(`decisionContrast[${i}]`, item, mode, issues);
    });
  }

  if (value.stageAssets !== undefined) {
    for (const stage of JOURNEY_STAGES) {
      const asset = value.stageAssets[stage];
      if (asset === undefined || isEmptyString(asset)) {
        issues.push({
          path: `stageAssets.${stage}`,
          code: "INCOMPLETE",
          message: `Stage "${stage}" lacks an asset reference`,
          severity: "warning",
        });
      }
    }
  }

  return finalizeResult(value, issues);
}
