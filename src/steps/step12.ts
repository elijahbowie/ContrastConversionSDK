import {
  EARLIEST_BREAK_DIAGNOSTIC,
  EARLIEST_BREAK_REPAIR,
  type DiagnosticStage,
  type RepairStage,
  type StageHealth,
} from "../catalogs/earliest-break.js";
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
import {
  OptimizationRecordSchema,
  type OptimizationRecord,
} from "../schemas/step12.js";

const defaults = (): OptimizationRecord => OptimizationRecordSchema.parse({});

export function createOptimizationRecord(
  partial?: Partial<OptimizationRecord>,
): OptimizationRecord {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as OptimizationRecord;
}

export function diagnoseEarliestBreak(input: {
  sequence?: "repair" | "diagnostic";
  stages: Partial<Record<RepairStage | DiagnosticStage, StageHealth>>;
}): Result<{ stage: RepairStage | DiagnosticStage } | null> {
  const sequence = input.sequence ?? "repair";
  const order =
    sequence === "repair"
      ? EARLIEST_BREAK_REPAIR
      : EARLIEST_BREAK_DIAGNOSTIC;

  for (const stage of order) {
    const health = input.stages[stage];
    if (health === "weak") {
      return { ok: true, value: { stage } };
    }
  }
  return { ok: true, value: null };
}

export function validateOptimizationRecord(
  doc: unknown,
  opts?: ValidateOptions,
): Result<OptimizationRecord> {
  const parsed = OptimizationRecordSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("eventDate", value.eventDate, mode, issues);
  checkStringField("audienceSource", value.audienceSource, mode, issues);
  checkStringField(
    "recognitionEvidence",
    value.recognitionEvidence,
    mode,
    issues,
  );
  checkStringField("mechanismRecall", value.mechanismRecall, mode, issues);
  checkStringField(
    "categoryAcceptance",
    value.categoryAcceptance,
    mode,
    issues,
  );
  checkStringField("earliestWeakStage", value.earliestWeakStage, mode, issues);
  checkStringField(
    "supportingAudienceLanguage",
    value.supportingAudienceLanguage,
    mode,
    issues,
  );
  checkStringField("currentHypothesis", value.currentHypothesis, mode, issues);
  checkStringField(
    "oneChangeForNextIteration",
    value.oneChangeForNextIteration,
    mode,
    issues,
  );
  checkStringField("guardrailMetric", value.guardrailMetric, mode, issues);

  const numericPaths: [string, number][] = [
    ["registrants", value.registrants],
    ["attendees", value.attendees],
    ["ctaClicks", value.ctaClicks],
    ["applications", value.applications],
    ["qualifiedApplications", value.qualifiedApplications],
    ["callsBooked", value.callsBooked],
    ["sales", value.sales],
    ["cashCollected", value.cashCollected],
    ["refundsOrCancellations", value.refundsOrCancellations],
    ["retentionMilestones.opening", value.retentionMilestones.opening],
    [
      "retentionMilestones.contradiction",
      value.retentionMilestones.contradiction,
    ],
    ["retentionMilestones.mechanism", value.retentionMilestones.mechanism],
    ["retentionMilestones.proof", value.retentionMilestones.proof],
    ["retentionMilestones.offer", value.retentionMilestones.offer],
  ];
  for (const [path, n] of numericPaths) {
    if (n < 0) {
      issues.push({
        path,
        code: "CHECK_FAILED",
        message: `${path} must be >= 0`,
        severity: mode === "strict" ? "error" : "warning",
      });
    }
  }

  return finalizeResult(value, issues);
}
