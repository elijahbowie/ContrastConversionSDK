import { z } from "zod";
import { PresentationFormatSchema } from "./common.js";

export const OptimizationRecordSchema = z.object({
  eventDate: z.string().default(""),
  format: PresentationFormatSchema.default("webinar"),
  audienceSource: z.string().default(""),
  registrants: z.number().finite().default(0),
  attendees: z.number().finite().default(0),
  retentionMilestones: z
    .object({
      opening: z.number().finite().default(0),
      contradiction: z.number().finite().default(0),
      mechanism: z.number().finite().default(0),
      proof: z.number().finite().default(0),
      offer: z.number().finite().default(0),
    })
    .prefault({}),
  recognitionEvidence: z.string().default(""),
  mechanismRecall: z.string().default(""),
  categoryAcceptance: z.string().default(""),
  ctaClicks: z.number().finite().default(0),
  applications: z.number().finite().default(0),
  qualifiedApplications: z.number().finite().default(0),
  callsBooked: z.number().finite().default(0),
  sales: z.number().finite().default(0),
  cashCollected: z.number().finite().default(0),
  refundsOrCancellations: z.number().finite().default(0),
  earliestWeakStage: z.string().default(""),
  supportingAudienceLanguage: z.string().default(""),
  currentHypothesis: z.string().default(""),
  oneChangeForNextIteration: z.string().default(""),
  guardrailMetric: z.string().default(""),
});

export type OptimizationRecord = z.infer<typeof OptimizationRecordSchema>;
