import { z } from "zod";
import { ConfidenceLevelSchema } from "./common.js";

export const ToleratedRealitySchema = z.object({
  audience: z.string().default(""),
  desiredResult: z.string().default(""),
  toleratedReality: z.string().default(""),
  copingBehavior: z.string().default(""),
  defaultExplanation: z.string().default(""),
  hiddenCost: z.string().default(""),
  preliminaryAlternativeDiagnosis: z
    .object({
      not: z.string().default(""),
      but: z.string().default(""),
    })
    .prefault({}),
  hypothesis: z.string().default(""),
  tests: z
    .object({
      frequency: z.boolean().optional(),
      recognition: z.boolean().optional(),
      cost: z.boolean().optional(),
      normalization: z.boolean().optional(),
      mechanismRelevance: z.boolean().optional(),
    })
    .default({}),
  confidence: ConfidenceLevelSchema.default("low"),
  possibleCauses: z.array(z.string()).optional(),
});

export type ToleratedReality = z.infer<typeof ToleratedRealitySchema>;
