import {
  BELIEF_SHIFT_BANDS,
  BELIEF_SHIFT_DIMENSIONS,
  PILOT_AUDIENCE_SIZE,
  type BeliefShiftBand,
  type BeliefShiftDim,
} from "../catalogs/belief-shift.js";
import {
  type Issue,
  type Result,
  type ValidateOptions,
  checkStringField,
  deepMergeCreate,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import type { BeliefShiftScores } from "../schemas/common.js";
import {
  ValidationRecordSchema,
  type ValidationRecord,
} from "../schemas/step11.js";

const defaults = (): ValidationRecord =>
  ValidationRecordSchema.parse({
    testFormat: "table_read",
    beliefShift: {
      recognition: 1,
      relevance: 1,
      contradiction: 1,
      mechanism: 1,
      proof: 1,
      category: 1,
      possibility: 1,
      offerFit: 1,
      qualification: 1,
      decision: 1,
    },
  });

export function createValidationRecord(
  partial?: Partial<ValidationRecord>,
): ValidationRecord {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as ValidationRecord;
}

export function scoreBeliefShift(
  scores: unknown,
): Result<{
  total: number;
  band: BeliefShiftBand;
  perDimension: Record<BeliefShiftDim, number>;
}> {
  const parsed = ValidationRecordSchema.shape.beliefShift.safeParse(scores);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const perDimension = {} as Record<BeliefShiftDim, number>;
  let total = 0;
  for (const dim of BELIEF_SHIFT_DIMENSIONS) {
    perDimension[dim] = value[dim];
    total += value[dim];
  }
  const bandEntry = BELIEF_SHIFT_BANDS.find(
    (b) => total >= b.min && total <= b.max,
  );
  const band: BeliefShiftBand =
    bandEntry?.band ?? "revisit_architecture";
  return { ok: true, value: { total, band, perDimension } };
}

export function validateValidationRecord(
  doc: unknown,
  opts?: ValidateOptions,
): Result<ValidationRecord> {
  const parsed = ValidationRecordSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("testAudience", value.testAudience, mode, issues);
  checkStringField("whyRepresentative", value.whyRepresentative, mode, issues);
  value.exactAudienceLanguage.forEach((item, i) => {
    checkStringField(`exactAudienceLanguage[${i}]`, item, mode, issues);
  });
  checkStringField(
    "mostRepeatedConfusion",
    value.mostRepeatedConfusion,
    mode,
    issues,
  );
  checkStringField("strongestObjection", value.strongestObjection, mode, issues);
  checkStringField(
    "earliestBreakInJourney",
    value.earliestBreakInJourney,
    mode,
    issues,
  );
  checkStringField("revisionRequired", value.revisionRequired, mode, issues);
  checkStringField(
    "claimNeedingStrongerEvidence",
    value.claimNeedingStrongerEvidence,
    mode,
    issues,
  );
  checkStringField(
    "assetToRemoveOrSimplify",
    value.assetToRemoveOrSimplify,
    mode,
    issues,
  );
  checkStringField("offerIssue", value.offerIssue, mode, issues);
  checkStringField("nextTest", value.nextTest, mode, issues);

  // beliefShift dims are required by Zod (1-5); scoreBeliefShift validates range
  const score = scoreBeliefShift(value.beliefShift);
  if (!score.ok) {
    issues.push(...score.issues);
  }

  if (
    value.testAudienceSize !== undefined &&
    (value.testAudienceSize < PILOT_AUDIENCE_SIZE.min ||
      value.testAudienceSize > PILOT_AUDIENCE_SIZE.max)
  ) {
    issues.push({
      path: "testAudienceSize",
      code: "CHECK_FAILED",
      message: `testAudienceSize ${value.testAudienceSize} outside pilot range ${PILOT_AUDIENCE_SIZE.min}–${PILOT_AUDIENCE_SIZE.max}`,
      severity: "warning",
    });
  }

  return finalizeResult(value, issues);
}

export type { BeliefShiftScores };
