import { z } from "zod";
import { BeliefShiftScoresSchema } from "./common.js";

export const ValidationRecordSchema = z.object({
  testAudience: z.string().default(""),
  testAudienceSize: z.number().optional(),
  whyRepresentative: z.string().default(""),
  testFormat: z.enum([
    "table_read",
    "no_slide",
    "pilot_webinar",
    "workshop",
    "recorded_review",
  ]),
  beliefShift: BeliefShiftScoresSchema,
  exactAudienceLanguage: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  mostRepeatedConfusion: z.string().default(""),
  strongestObjection: z.string().default(""),
  earliestBreakInJourney: z.string().default(""),
  revisionRequired: z.string().default(""),
  claimNeedingStrongerEvidence: z.string().default(""),
  assetToRemoveOrSimplify: z.string().default(""),
  offerIssue: z.string().default(""),
  nextTest: z.string().default(""),
});

export type ValidationRecord = z.infer<typeof ValidationRecordSchema>;
