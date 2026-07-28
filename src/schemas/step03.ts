import { z } from "zod";
import { ConfidenceLevelSchema } from "./common.js";

export const CentralFrameThesisSchema = z.object({
  oldFrame: z.string().default(""),
  expectedRealityIfCorrect: z.string().default(""),
  contradictingEvidence: z.string().default(""),
  betterMechanism: z.string().default(""),
  newFrame: z.string().default(""),
  newSolutionCategory: z.string().default(""),
  centralThesis: z.string().default(""),
  governingLine: z.string().default(""),
  thesisLadder: z
    .object({
      fullExplanation: z.string().default(""),
      coreArgument: z.string().default(""),
      centralThesis: z.string().default(""),
      governingLine: z.string().default(""),
    })
    .prefault({}),
  thesisTests: z
    .object({
      specific: z.boolean().optional(),
      meaningfullyDifferent: z.boolean().optional(),
      supported: z.boolean().optional(),
      causal: z.boolean().optional(),
      actionable: z.boolean().optional(),
      aligned: z.boolean().optional(),
      compressible: z.boolean().optional(),
    })
    .default({}),
  confidence: ConfidenceLevelSchema.default("low"),
});

export type CentralFrameThesis = z.infer<typeof CentralFrameThesisSchema>;
