import {
  FORMAT_PRIORITY_RULES,
  RULE_LABELS,
  type FormatSelectionInput,
  type PresentationFormat,
} from "../catalogs/formats.js";
import { type Result } from "../result.js";
import { z } from "zod";
import { zodToIssues } from "../result.js";

export const FormatSelectionInputSchema = z.object({
  beliefChangeRequired: z.enum(["low", "moderate", "high"]),
  trustRequired: z.enum(["low", "moderate", "high"]),
  implementationBeforeSale: z.boolean(),
  offerComplexity: z.enum(["simple", "moderate", "complex"]),
  audienceWarmth: z.enum(["cold", "warm", "customer"]),
  goal: z.enum(["convert", "authority", "ascend", "educate"]),
});

export function selectPresentationFormat(
  input: FormatSelectionInput,
): Result<{
  primary: PresentationFormat;
  alternatives: PresentationFormat[];
  rationale: string[];
  matchedRule: number;
}> {
  const parsed = FormatSelectionInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const data = parsed.data;

  const matched: { n: number; primary: PresentationFormat }[] = [];
  for (const rule of FORMAT_PRIORITY_RULES) {
    if (rule.when(data)) {
      matched.push({ n: rule.n, primary: rule.primary });
    }
  }

  if (matched.length === 0) {
    return {
      ok: false,
      issues: [
        {
          path: "",
          code: "SCHEMA",
          message: "No format priority rule matched",
          severity: "error",
        },
      ],
    };
  }

  const first = matched[0]!;
  const rationale: string[] = [
    `Matched rule ${first.n}: ${RULE_LABELS[first.n]}`,
  ];

  const alternatives: PresentationFormat[] = [];
  for (let i = 1; i < matched.length && alternatives.length < 2; i++) {
    const next = matched[i]!;
    if (
      next.primary !== first.primary &&
      !alternatives.includes(next.primary)
    ) {
      alternatives.push(next.primary);
      rationale.push(`Matched rule ${next.n}: ${RULE_LABELS[next.n]}`);
    }
  }

  // If only default rule 9 matches, alternatives: []
  if (first.n === 9 && matched.length === 1) {
    return {
      ok: true,
      value: {
        primary: first.primary,
        alternatives: [],
        rationale,
        matchedRule: first.n,
      },
    };
  }

  return {
    ok: true,
    value: {
      primary: first.primary,
      alternatives,
      rationale,
      matchedRule: first.n,
    },
  };
}

export type { FormatSelectionInput };
