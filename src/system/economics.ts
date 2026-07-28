import { type Result, zodToIssues } from "../result.js";
import {
  EconomicComparisonInputSchema,
  type EconomicComparisonInput,
} from "../schemas/system.js";

export function evaluateEconomicComparison(
  input: unknown,
): Result<{
  statusQuoTotal: number;
  interventionTotal: number;
  delta: number;
}> {
  const parsed = EconomicComparisonInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const i = parsed.data;
  const statusQuoTotal =
    i.currentCost + i.continuedCost + i.opportunityCost;
  const interventionTotal =
    i.interventionCost + i.implementationBurden + i.residualRisk;
  const delta = statusQuoTotal - interventionTotal;
  return {
    ok: true,
    value: { statusQuoTotal, interventionTotal, delta },
  };
}

export type { EconomicComparisonInput };
