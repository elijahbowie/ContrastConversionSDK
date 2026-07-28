import { z } from "zod";
import { CausalChainSchema } from "./common.js";

export const ContrastProofChainSchema = z.object({
  centralThesis: z.string().default(""),
  recognitionEvidence: z.array(z.string()).default([]),
  oldFramePrediction: z.string().default(""),
  contradictingEvidence: z.string().default(""),
  mechanismChain: CausalChainSchema.default({ stages: [] }),
  patternProof: z.string().default(""),
  caseProof: z.string().default(""),
  dataOrDemonstrationProof: z.string().default(""),
  bestStructuralAnalogy: z.string().default(""),
  importantDisanalogy: z.string().default(""),
  solutionImplication: z.string().default(""),
  newSolutionCategory: z.string().default(""),
  contrastCoverage: z
    .object({
      reality: z.boolean().optional(),
      explanation: z.boolean().optional(),
      solution: z.boolean().optional(),
    })
    .default({}),
});

export type ContrastProofChain = z.infer<typeof ContrastProofChainSchema>;
