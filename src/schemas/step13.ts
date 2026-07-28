import { z } from "zod";

export const ScaleBriefSchema = z.object({
  coreThesis: z.string().default(""),
  nonNegotiableMechanism: z.string().default(""),
  governingLines: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  coreModules: z.array(z.string()).default([]),
  formatsToCreate: z.array(z.string()).default([]),
  purposeOfEachFormat: z.record(z.string(), z.string()).prefault({}),
  approvedAdaptations: z.string().default(""),
  elementsThatMustNotChange: z.array(z.string()).default([]),
  facilitationStandards: z.string().default(""),
  proofLibraryCategories: z.array(z.string()).default([]),
  repurposingMatrix: z
    .array(
      z.object({
        source: z.string().default(""),
        targets: z.array(z.string()).default([]),
      }),
    )
    .default([]),
  versionControlSystem: z.string().default(""),
  qualityOwner: z.string().default(""),
});

export type ScaleBrief = z.infer<typeof ScaleBriefSchema>;
