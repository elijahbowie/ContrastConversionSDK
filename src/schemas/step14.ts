import { z } from "zod";

export const FulfillmentFeedbackSchema = z.object({
  promisedInstalledOutcome: z.string().default(""),
  clientStatedExpectation: z.string().default(""),
  baselineMetrics: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  requiredClientBehaviors: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  commonImplementationBottlenecks: z
    .tuple([
      z.string().default(""),
      z.string().default(""),
      z.string().default(""),
    ])
    .default(["", "", ""]),
  repeatedConfusion: z.string().default(""),
  strongestSuccessfulPattern: z.string().default(""),
  highEffortFailurePattern: z.string().default(""),
  qualificationSignalDiscovered: z.string().default(""),
  methodologyRevisionRequired: z.string().default(""),
  offerRevisionRequired: z.string().default(""),
  presentationClaimToClarify: z.string().default(""),
  proofAssetCreated: z.string().default(""),
  nextConstraintDiscovered: z.string().default(""),
  potentialAscensionCategory: z.string().default(""),
  evidenceAscensionAppropriate: z.string().default(""),
});

export type FulfillmentFeedback = z.infer<typeof FulfillmentFeedbackSchema>;
