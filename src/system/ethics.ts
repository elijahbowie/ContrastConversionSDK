import {
  type Issue,
  type Result,
  checkBooleanFlag,
  finalizeResult,
  zodToIssues,
} from "../result.js";
import {
  EthicalTestAnswersSchema,
  type EthicalTestAnswers,
} from "../schemas/common.js";

export function evaluateEthicalTests(
  answers: unknown,
): Result<{ passed: number; total: 4; allPassed: boolean }> {
  const parsed = EthicalTestAnswersSchema.safeParse(answers);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const a = parsed.data;
  const issues: Issue[] = [];
  // Ethical tests always use strict checklist semantics for scoring
  checkBooleanFlag("morningAfter", a.morningAfter, "strict", issues);
  checkBooleanFlag("symmetry", a.symmetry, "strict", issues);
  checkBooleanFlag("direction", a.direction, "strict", issues);
  checkBooleanFlag("fulfillment", a.fulfillment, "strict", issues);

  const flags = [a.morningAfter, a.symmetry, a.direction, a.fulfillment];
  const passed = flags.filter((f) => f === true).length;
  const value = { passed, total: 4 as const, allPassed: passed === 4 };

  // SCHEMA-free scoring: always ok:true with allPassed reflecting completeness
  // Plan: "SCHEMA if inputs fail Zod; otherwise Result.ok:true with allPassed"
  return { ok: true, value };
}

export type { EthicalTestAnswers };
