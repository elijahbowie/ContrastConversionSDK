import { z } from "zod";
import { JOURNEY_STAGES } from "../catalogs/frameworks.js";

export const AudienceJourneySchema = z.object({
  startingBelief: z.string().default(""),
  recognitionMoment: z.string().default(""),
  coreContradiction: z.string().default(""),
  oldBeliefToWeaken: z.string().default(""),
  mechanismUnderstanding: z
    .object({
      cause: z.string().default(""),
      effect: z.string().default(""),
    })
    .prefault({}),
  newCategory: z.string().default(""),
  proofRequired: z.string().default(""),
  preOfferBelief: z.string().default(""),
  decisionContrast: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  finalEmotionalState: z
    .object({
      shouldFeel: z.string().default(""),
      notFeel: z.string().default(""),
    })
    .prefault({}),
  stageAssets: z
    .record(z.enum(JOURNEY_STAGES), z.string())
    .optional(),
});

export type AudienceJourney = z.infer<typeof AudienceJourneySchema>;
