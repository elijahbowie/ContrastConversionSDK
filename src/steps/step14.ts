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
  FulfillmentFeedbackSchema,
  type FulfillmentFeedback,
} from "../schemas/step14.js";

const defaults = (): FulfillmentFeedback =>
  FulfillmentFeedbackSchema.parse({});

export function createFulfillmentFeedback(
  partial?: Partial<FulfillmentFeedback>,
): FulfillmentFeedback {
  return deepMergeCreate(
    defaults() as Record<string, unknown>,
    partial as Partial<Record<string, unknown>>,
  ) as FulfillmentFeedback;
}

export type OutcomePattern =
  | "high_implementation_strong_outcome"
  | "high_implementation_weak_outcome"
  | "low_implementation_strong_outcome"
  | "low_implementation_weak_outcome";

export function classifyOutcomePattern(input: {
  implementation: "high" | "low";
  outcome: "strong" | "weak";
}): Result<{ pattern: OutcomePattern }> {
  const { implementation, outcome } = input;
  if (
    (implementation !== "high" && implementation !== "low") ||
    (outcome !== "strong" && outcome !== "weak")
  ) {
    return {
      ok: false,
      issues: [
        {
          path: "",
          code: "SCHEMA",
          message: "Invalid implementation/outcome inputs",
          severity: "error",
        },
      ],
    };
  }
  const pattern =
    `${implementation}_implementation_${outcome}_outcome` as OutcomePattern;
  return { ok: true, value: { pattern } };
}

export function validateFulfillmentFeedback(
  doc: unknown,
  opts?: ValidateOptions,
): Result<FulfillmentFeedback> {
  const parsed = FulfillmentFeedbackSchema.safeParse(doc);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const value = parsed.data;
  const mode = getMode(opts);
  const issues: Issue[] = [];

  checkStringField(
    "promisedInstalledOutcome",
    value.promisedInstalledOutcome,
    mode,
    issues,
  );
  checkStringField(
    "clientStatedExpectation",
    value.clientStatedExpectation,
    mode,
    issues,
  );

  const triples: [string, readonly [string, string, string]][] = [
    ["baselineMetrics", value.baselineMetrics],
    ["requiredClientBehaviors", value.requiredClientBehaviors],
    ["commonImplementationBottlenecks", value.commonImplementationBottlenecks],
  ];
  for (const [path, arr] of triples) {
    if (arr.length !== 3) {
      issues.push({
        path,
        code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
        message: `${path} must have length 3`,
        severity: mode === "strict" ? "error" : "warning",
      });
    } else {
      arr.forEach((item, i) => {
        checkStringField(`${path}[${i}]`, item, mode, issues);
      });
    }
  }

  const stringFields: [string, string][] = [
    ["repeatedConfusion", value.repeatedConfusion],
    ["strongestSuccessfulPattern", value.strongestSuccessfulPattern],
    ["highEffortFailurePattern", value.highEffortFailurePattern],
    ["qualificationSignalDiscovered", value.qualificationSignalDiscovered],
    ["methodologyRevisionRequired", value.methodologyRevisionRequired],
    ["offerRevisionRequired", value.offerRevisionRequired],
    ["presentationClaimToClarify", value.presentationClaimToClarify],
    ["proofAssetCreated", value.proofAssetCreated],
    ["nextConstraintDiscovered", value.nextConstraintDiscovered],
    ["potentialAscensionCategory", value.potentialAscensionCategory],
    ["evidenceAscensionAppropriate", value.evidenceAscensionAppropriate],
  ];
  for (const [path, v] of stringFields) {
    checkStringField(path, v, mode, issues);
  }

  return finalizeResult(value, issues);
}
