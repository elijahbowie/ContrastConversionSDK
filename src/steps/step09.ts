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
import { VisualPlanSchema, type VisualPlan } from "../schemas/step09.js";

const defaults = (): VisualPlan => VisualPlanSchema.parse({});

export function createVisualPlan(partial?: Partial<VisualPlan>): VisualPlan {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as VisualPlan;
}

export function validateVisualPlan(
  doc: unknown,
  opts?: ValidateOptions,
): Result<VisualPlan> {
  const parsed = VisualPlanSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  if (value.slides.length < 1) {
    issues.push({
      path: "slides",
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: "At least one slide is required",
      severity: mode === "strict" ? "error" : "warning",
    });
  }
  value.slides.forEach((slide, i) => {
    checkStringField(
      `slides[${i}].argumentHeadline`,
      slide.argumentHeadline,
      mode,
      issues,
    );
    checkStringField(`slides[${i}].hears`, slide.hears, mode, issues);
    checkStringField(`slides[${i}].sees`, slide.sees, mode, issues);
    checkStringField(
      `slides[${i}].mainFocalPoint`,
      slide.mainFocalPoint,
      mode,
      issues,
    );
    checkStringField(
      `slides[${i}].supportingDetail`,
      slide.supportingDetail,
      mode,
      issues,
    );
    checkStringField(
      `slides[${i}].revealSequence`,
      slide.revealSequence,
      mode,
      issues,
    );
    checkStringField(
      `slides[${i}].callbackOrMotif`,
      slide.callbackOrMotif,
      mode,
      issues,
    );
    checkStringField(
      `slides[${i}].sourceOrQualification`,
      slide.sourceOrQualification,
      mode,
      issues,
    );
  });

  const deckFields: [string, string][] = [
    ["deckSystem.primaryVisualMetaphor", value.deckSystem.primaryVisualMetaphor],
    ["deckSystem.oldFrameTreatment", value.deckSystem.oldFrameTreatment],
    ["deckSystem.newFrameTreatment", value.deckSystem.newFrameTreatment],
    ["deckSystem.proofTreatment", value.deckSystem.proofTreatment],
    [
      "deckSystem.governingPrincipleTreatment",
      value.deckSystem.governingPrincipleTreatment,
    ],
    ["deckSystem.fontHierarchy", value.deckSystem.fontHierarchy],
    ["deckSystem.slideDensityRules", value.deckSystem.slideDensityRules],
    ["deckSystem.diagramStyle", value.deckSystem.diagramStyle],
    ["deckSystem.imageRules", value.deckSystem.imageRules],
    ["deckSystem.animationRules", value.deckSystem.animationRules],
  ];
  for (const [path, v] of deckFields) {
    checkStringField(path, v, mode, issues);
  }

  return finalizeResult(value, issues);
}
