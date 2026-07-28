import { z } from "zod";

export const OfferSchema = z.object({
  offerName: z.string().default(""),
  audience: z.string().default(""),
  installedOutcome: z.string().default(""),
  beforeState: z.string().default(""),
  afterState: z.string().default(""),
  coreMechanism: z.string().default(""),
  implementationPhases: z.array(z.string()).default([]),
  mainDeliverables: z.array(z.string()).default([]),
  supportMechanisms: z.array(z.string()).default([]),
  clientResponsibilities: z.array(z.string()).default([]),
  fitCriteria: z.array(z.string()).default([]),
  nonFitCriteria: z.array(z.string()).default([]),
  relevantAlternatives: z
    .object({
      continue: z.string().default(""),
      buildIndependently: z.string().default(""),
      useGuidedImplementation: z.string().default(""),
    })
    .prefault({}),
  investment: z.string().default(""),
  paymentOptions: z.array(z.string()).default([]),
  genuineUrgencyOrCapacityLimit: z.string().optional(),
  nextAction: z.string().default(""),
  offerBridge: z.string().default(""),
  ctaType: z
    .enum(["direct_checkout", "application", "strategy_call", "deposit"])
    .optional(),
});

export type Offer = z.infer<typeof OfferSchema>;
