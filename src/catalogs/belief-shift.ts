export type BeliefShiftBand =
  | "strong"
  | "effective"
  | "promising"
  | "failing_shifts"
  | "revisit_architecture";

export const BELIEF_SHIFT_DIMENSIONS = [
  "recognition",
  "relevance",
  "contradiction",
  "mechanism",
  "proof",
  "category",
  "possibility",
  "offerFit",
  "qualification",
  "decision",
] as const;

export type BeliefShiftDim = (typeof BELIEF_SHIFT_DIMENSIONS)[number];

export const BELIEF_SHIFT_BANDS = [
  { min: 45, max: 50, band: "strong" as const },
  { min: 40, max: 44, band: "effective" as const },
  { min: 35, max: 39, band: "promising" as const },
  { min: 30, max: 34, band: "failing_shifts" as const },
  { min: 10, max: 29, band: "revisit_architecture" as const },
] as const;

export const PILOT_AUDIENCE_SIZE = { min: 5, max: 10 } as const;
