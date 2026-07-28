import { z } from "zod";
import { PresentationFormatSchema } from "./common.js";
import { SKELETON_SECTIONS } from "../catalogs/frameworks.js";

export const SlideMapEntrySchema = z.object({
  slideNumber: z.number(),
  workingHeadline: z.string().default(""),
  oneJob: z.string().default(""),
  currentBelief: z.string().default(""),
  newBelief: z.string().default(""),
  asset: z.string().default(""),
  evidence: z.string().default(""),
  audienceInteraction: z.string().default(""),
  transition: z.string().default(""),
  estimatedTime: z.string().default(""),
});

export type SlideMapEntry = z.infer<typeof SlideMapEntrySchema>;

export const SectionMapEntrySchema = z.object({
  section: z.enum(SKELETON_SECTIONS),
  purpose: z.string().default(""),
  requiredBeliefShift: z.string().default(""),
  time: z.string().default(""),
});

export const PresentationSkeletonSchema = z.object({
  format: PresentationFormatSchema.default("webinar"),
  totalDuration: z.string().default(""),
  desiredNextAction: z.string().default(""),
  openingBelief: z.string().default(""),
  preOfferBelief: z.string().default(""),
  finalDecisionQuestion: z.string().default(""),
  sectionMap: z.array(SectionMapEntrySchema).default([]),
  slides: z.array(SlideMapEntrySchema).default([]),
});

export type PresentationSkeleton = z.infer<typeof PresentationSkeletonSchema>;
