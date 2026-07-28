import { z } from "zod";

export const VisualSlidePlanSchema = z.object({
  slideNumber: z.number(),
  argumentHeadline: z.string().default(""),
  slideJob: z.enum([
    "recognition",
    "contrast",
    "mechanism",
    "proof",
    "category",
    "decision",
  ]),
  hears: z.string().default(""),
  sees: z.string().default(""),
  visualFormat: z.enum([
    "sentence",
    "diagram",
    "table",
    "number",
    "quotation",
    "image",
    "worksheet",
  ]),
  mainFocalPoint: z.string().default(""),
  supportingDetail: z.string().default(""),
  revealSequence: z.string().default(""),
  callbackOrMotif: z.string().default(""),
  sourceOrQualification: z.string().default(""),
});

export type VisualSlidePlan = z.infer<typeof VisualSlidePlanSchema>;

export const VisualPlanSchema = z.object({
  slides: z.array(VisualSlidePlanSchema).default([]),
  deckSystem: z
    .object({
      primaryVisualMetaphor: z.string().default(""),
      oldFrameTreatment: z.string().default(""),
      newFrameTreatment: z.string().default(""),
      proofTreatment: z.string().default(""),
      governingPrincipleTreatment: z.string().default(""),
      fontHierarchy: z.string().default(""),
      slideDensityRules: z.string().default(""),
      diagramStyle: z.string().default(""),
      imageRules: z.string().default(""),
      animationRules: z.string().default(""),
    })
    .prefault({}),
});

export type VisualPlan = z.infer<typeof VisualPlanSchema>;
