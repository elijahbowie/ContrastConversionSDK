import type { OfferReadinessBand } from "../catalogs/offer-readiness.js";
import {
  type Issue,
  type Result,
  type ValidateOptions,
  finalizeResult,
  getMode,
  zodToIssues,
} from "../result.js";
import {
  PresentationProjectSchema,
  type PresentationProject,
} from "../schemas/project.js";
import { validateToleratedReality } from "../steps/step01.js";
import { validateMechanismDiagnosis } from "../steps/step02.js";
import { validateCentralFrameThesis } from "../steps/step03.js";
import { validateContrastProofChain } from "../steps/step04.js";
import { validateAudienceJourney } from "../steps/step05.js";
import { validateContrastAssets } from "../steps/step06.js";
import { validatePresentationSkeleton } from "../steps/step07.js";
import { validateSpokenArgument } from "../steps/step08.js";
import { validateVisualPlan } from "../steps/step09.js";
import { validateOffer } from "../steps/step10.js";
import { validateValidationRecord } from "../steps/step11.js";
import { validateOptimizationRecord } from "../steps/step12.js";
import { validateScaleBrief } from "../steps/step13.js";
import { validateFulfillmentFeedback } from "../steps/step14.js";
import { evaluateEthicalTests } from "../system/ethics.js";
import { buildFrameToOfferBridge } from "../system/frame-bridge.js";
import { scoreOfferReadiness } from "../system/offer-readiness.js";

export type ProjectValidationValue = {
  project: PresentationProject;
  stepResults: Partial<
    Record<keyof PresentationProject["steps"], Result<unknown>>
  >;
  offerReadiness?: {
    total: number;
    band: OfferReadinessBand;
    recommendation: string;
  };
};

export const STEP_VALIDATORS: {
  [K in keyof PresentationProject["steps"]]-?: (
    doc: unknown,
    opts?: ValidateOptions,
  ) => Result<unknown>;
} = {
  toleratedReality: validateToleratedReality,
  mechanismDiagnosis: validateMechanismDiagnosis,
  centralFrameThesis: validateCentralFrameThesis,
  proofChain: validateContrastProofChain,
  audienceJourney: validateAudienceJourney,
  contrastAssets: validateContrastAssets,
  skeleton: validatePresentationSkeleton,
  spokenArgument: validateSpokenArgument,
  visualPlan: validateVisualPlan,
  offer: validateOffer,
  validation: validateValidationRecord,
  optimization: validateOptimizationRecord,
  scale: validateScaleBrief,
  fulfillment: validateFulfillmentFeedback,
};

export function validateProject(
  project: unknown,
  opts?: ValidateOptions,
): Result<ProjectValidationValue> {
  const parsed = PresentationProjectSchema.safeParse(project);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const validateOpts: ValidateOptions = { mode };
  const issues: Issue[] = [];
  const stepResults: ProjectValidationValue["stepResults"] = {};
  let offerReadiness: ProjectValidationValue["offerReadiness"];

  for (const key of Object.keys(STEP_VALIDATORS) as Array<
    keyof PresentationProject["steps"]
  >) {
    const stepDoc = value.steps[key];
    if (stepDoc === undefined) continue;
    const result = STEP_VALIDATORS[key](stepDoc, validateOpts);
    stepResults[key] = result;
    if (!result.ok) {
      issues.push(
        ...result.issues.map((i) => ({
          ...i,
          path: i.path
            ? `steps.${String(key)}.${i.path}`
            : `steps.${String(key)}`,
        })),
      );
    } else if (result.warnings) {
      issues.push(
        ...result.warnings.map((i) => ({
          ...i,
          path: i.path
            ? `steps.${String(key)}.${i.path}`
            : `steps.${String(key)}`,
        })),
      );
    }
  }

  if (value.system?.offerReadiness !== undefined) {
    const readiness = scoreOfferReadiness(value.system.offerReadiness);
    if (!readiness.ok) {
      issues.push(
        ...readiness.issues.map((i) => ({
          ...i,
          path: i.path
            ? `system.offerReadiness.${i.path}`
            : "system.offerReadiness",
        })),
      );
    } else {
      offerReadiness = readiness.value;
    }
  }

  if (value.system?.ethicalTests !== undefined) {
    const ethics = evaluateEthicalTests(value.system.ethicalTests);
    if (!ethics.ok) {
      issues.push(
        ...ethics.issues.map((i) => ({
          ...i,
          path: i.path
            ? `system.ethicalTests.${i.path}`
            : "system.ethicalTests",
        })),
      );
    } else if (!ethics.value.allPassed) {
      const a = value.system.ethicalTests;
      const flags: [string, boolean | undefined][] = [
        ["morningAfter", a.morningAfter],
        ["symmetry", a.symmetry],
        ["direction", a.direction],
        ["fulfillment", a.fulfillment],
      ];
      for (const [name, flag] of flags) {
        if (flag !== true) {
          issues.push({
            path: `system.ethicalTests.${name}`,
            code: flag === undefined ? (mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE") : "CHECK_FAILED",
            message: `Ethical test "${name}" did not pass`,
            severity: mode === "strict" ? "error" : "warning",
          });
        }
      }
    }
  }

  if (value.system?.frameToOfferBridge !== undefined) {
    const bridge = buildFrameToOfferBridge(
      value.system.frameToOfferBridge,
      validateOpts,
    );
    if (!bridge.ok) {
      issues.push(
        ...bridge.issues.map((i) => ({
          ...i,
          path: i.path
            ? `system.frameToOfferBridge.${i.path}`
            : "system.frameToOfferBridge",
        })),
      );
    } else if (bridge.warnings) {
      issues.push(
        ...bridge.warnings.map((i) => ({
          ...i,
          path: i.path
            ? `system.frameToOfferBridge.${i.path}`
            : "system.frameToOfferBridge",
        })),
      );
    }
  }

  return finalizeResult(
    {
      project: value,
      stepResults,
      ...(offerReadiness !== undefined ? { offerReadiness } : {}),
    },
    issues,
  );
}
