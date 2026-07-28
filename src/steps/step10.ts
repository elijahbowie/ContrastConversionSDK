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
import { OfferSchema, type Offer } from "../schemas/step10.js";

const defaults = (): Offer => OfferSchema.parse({});

export function createOffer(partial?: Partial<Offer>): Offer {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as Offer;
}

export function validateOffer(
  doc: unknown,
  opts?: ValidateOptions,
): Result<Offer> {
  const parsed = OfferSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField("offerName", value.offerName, mode, issues);
  checkStringField("audience", value.audience, mode, issues);
  checkStringField("installedOutcome", value.installedOutcome, mode, issues);
  checkStringField("beforeState", value.beforeState, mode, issues);
  checkStringField("afterState", value.afterState, mode, issues);
  checkStringField("coreMechanism", value.coreMechanism, mode, issues);
  checkStringArray(
    "implementationPhases",
    value.implementationPhases,
    mode,
    issues,
    { exact: 5 },
  );
  checkStringArray("mainDeliverables", value.mainDeliverables, mode, issues, {
    exact: 3,
  });
  checkStringArray("supportMechanisms", value.supportMechanisms, mode, issues, {
    exact: 3,
  });
  checkStringArray(
    "clientResponsibilities",
    value.clientResponsibilities,
    mode,
    issues,
    { exact: 3 },
  );
  checkStringArray("fitCriteria", value.fitCriteria, mode, issues, { min: 1 });
  checkStringArray("nonFitCriteria", value.nonFitCriteria, mode, issues, {
    min: 1,
  });
  checkStringField(
    "relevantAlternatives.continue",
    value.relevantAlternatives.continue,
    mode,
    issues,
  );
  checkStringField(
    "relevantAlternatives.buildIndependently",
    value.relevantAlternatives.buildIndependently,
    mode,
    issues,
  );
  checkStringField(
    "relevantAlternatives.useGuidedImplementation",
    value.relevantAlternatives.useGuidedImplementation,
    mode,
    issues,
  );
  checkStringField("investment", value.investment, mode, issues);
  checkStringArray("paymentOptions", value.paymentOptions, mode, issues, {
    min: 1,
  });
  checkStringField("nextAction", value.nextAction, mode, issues);
  checkStringField("offerBridge", value.offerBridge, mode, issues);

  if (value.ctaType === undefined) {
    issues.push({
      path: "ctaType",
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: "ctaType is required",
      severity: mode === "strict" ? "error" : "warning",
    });
  }

  return finalizeResult(value, issues);
}
