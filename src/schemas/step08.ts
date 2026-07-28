import { z } from "zod";
import { PresentationFormatSchema } from "./common.js";

export const SpokenArgumentSchema = z.object({
  presentationOpening: z.string().default(""),
  recognitionStoryOrScene: z.string().default(""),
  mainContradiction: z.string().default(""),
  oldExplanation: z.string().default(""),
  mechanismReveal: z.string().default(""),
  mechanismExample: z.string().default(""),
  governingLine: z.string().default(""),
  newCategoryStatement: z.string().default(""),
  methodExplanation: z.string().default(""),
  caseStudyScript: z.string().default(""),
  audienceInteraction: z.string().default(""),
  decisionPathExplanation: z.string().default(""),
  offerBridge: z.string().default(""),
  qualificationLanguage: z.string().default(""),
  investmentExplanation: z.string().default(""),
  closingInvitation: z.string().default(""),
  finalGoverningLine: z.string().default(""),
  format: PresentationFormatSchema.optional(),
});

export type SpokenArgument = z.infer<typeof SpokenArgumentSchema>;
