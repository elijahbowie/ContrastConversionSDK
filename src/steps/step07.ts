import { SKELETON_SECTIONS } from "../catalogs/frameworks.js";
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
  PresentationSkeletonSchema,
  type PresentationSkeleton,
} from "../schemas/step07.js";

const defaults = (): PresentationSkeleton =>
  PresentationSkeletonSchema.parse({});

export function createPresentationSkeleton(
  partial?: Partial<PresentationSkeleton>,
): PresentationSkeleton {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as PresentationSkeleton;
}

export function validatePresentationSkeleton(
  doc: unknown,
  opts?: ValidateOptions,
): Result<PresentationSkeleton> {
  const parsed = PresentationSkeletonSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("totalDuration", value.totalDuration, mode, issues);
  checkStringField("desiredNextAction", value.desiredNextAction, mode, issues);
  checkStringField("openingBelief", value.openingBelief, mode, issues);
  checkStringField("preOfferBelief", value.preOfferBelief, mode, issues);
  checkStringField(
    "finalDecisionQuestion",
    value.finalDecisionQuestion,
    mode,
    issues,
  );

  if (value.slides.length < 1) {
    issues.push({
      path: "slides",
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: "At least one slide is required",
      severity: mode === "strict" ? "error" : "warning",
    });
  }
  value.slides.forEach((slide, i) => {
    checkStringField(`slides[${i}].workingHeadline`, slide.workingHeadline, mode, issues);
    checkStringField(`slides[${i}].oneJob`, slide.oneJob, mode, issues);
    checkStringField(`slides[${i}].currentBelief`, slide.currentBelief, mode, issues);
    checkStringField(`slides[${i}].newBelief`, slide.newBelief, mode, issues);
    checkStringField(`slides[${i}].asset`, slide.asset, mode, issues);
    checkStringField(`slides[${i}].evidence`, slide.evidence, mode, issues);
    checkStringField(
      `slides[${i}].audienceInteraction`,
      slide.audienceInteraction,
      mode,
      issues,
    );
    checkStringField(`slides[${i}].transition`, slide.transition, mode, issues);
    checkStringField(`slides[${i}].estimatedTime`, slide.estimatedTime, mode, issues);
  });

  const covered = new Set(value.sectionMap.map((s) => s.section));
  for (const id of SKELETON_SECTIONS) {
    if (!covered.has(id)) {
      issues.push({
        path: "sectionMap",
        code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
        message: `sectionMap missing required section "${id}"`,
        severity: mode === "strict" ? "error" : "warning",
      });
    }
  }

  return finalizeResult(value, issues);
}
