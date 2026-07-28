import { z } from "zod";
import { CausalChainSchema, ProofAssetSchema } from "./common.js";

const OptionalProofAssetSchema = ProofAssetSchema.nullish().transform(
  (v) => v ?? undefined,
);

export const ContrastAssetsSchema = z.object({
  recognitionScene: z.string().default(""),
  exactAudienceLanguage: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  anchorContrast: z.string().default(""),
  structuralMapping: z
    .array(
      z.object({
        target: z.string().default(""),
        comparison: z.string().default(""),
      }),
    )
    .default([]),
  importantLimitation: z.string().default(""),
  anchorNumber: z.string().default(""),
  mechanismChain: CausalChainSchema.default({ stages: [] }),
  replacementChain: CausalChainSchema.default({ stages: [] }),
  diagnosisLine: z.string().default(""),
  mechanismLine: z.string().default(""),
  solutionLine: z.string().default(""),
  proofAssets: z
    .tuple([
      ProofAssetSchema.prefault({}),
      OptionalProofAssetSchema,
      OptionalProofAssetSchema,
    ])
    .default([
      {
        title: "",
        before: "",
        oldDiagnosis: "",
        mechanism: "",
        intervention: "",
        result: "",
        conditionsOrLimitations: "",
        job: "",
      },
      undefined,
      undefined,
    ]),
  decisionContrast: z
    .object({
      continue: z.string().default(""),
      buildIndependently: z.string().default(""),
      useGuided: z.string().default(""),
    })
    .prefault({}),
  job: z.string().optional(),
  lengthVariants: z
    .object({
      full: z.string().default(""),
      slide: z.string().default(""),
      spoken: z.string().default(""),
      governingLine: z.string().default(""),
    })
    .optional(),
});

export type ContrastAssets = z.infer<typeof ContrastAssetsSchema>;
