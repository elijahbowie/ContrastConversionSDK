import { z } from "zod";
import { CausalChainSchema, ConfidenceLevelSchema } from "./common.js";

export const MechanismDiagnosisSchema = z.object({
  validatedToleratedReality: z.string().default(""),
  currentCopingBehavior: z.string().default(""),
  defaultDiagnosis: z.string().default(""),
  evidenceAgainstDiagnosis: z
    .object({
      ifExpected: z.string().default(""),
      insteadObserve: z.string().default(""),
    })
    .prefault({}),
  competingMechanisms: z.array(z.string()).default([]),
  bestSupportedMechanism: z.string().default(""),
  causalChain: CausalChainSchema.default({ stages: [] }),
  leveragePoint: z.string().default(""),
  mechanismTests: z
    .object({
      explanatoryPower: z.boolean().optional(),
      repetition: z.boolean().optional(),
      failedAttemptFit: z.boolean().optional(),
      evidence: z.boolean().optional(),
      actionability: z.boolean().optional(),
      offerAlignment: z.boolean().optional(),
    })
    .default({}),
  confidence: ConfidenceLevelSchema.default("low"),
});

export type MechanismDiagnosis = z.infer<typeof MechanismDiagnosisSchema>;
