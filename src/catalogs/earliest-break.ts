export const EARLIEST_BREAK_REPAIR = [
  "recognition",
  "contradiction",
  "mechanism",
  "proof",
  "category",
  "offer",
  "decision",
] as const;

export type RepairStage = (typeof EARLIEST_BREAK_REPAIR)[number];

export const EARLIEST_BREAK_DIAGNOSTIC = [
  "audience_fit",
  "registration",
  "attendance",
  "recognition",
  "retention",
  "contradiction",
  "mechanism_acceptance",
  "new_category_acceptance",
  "offer_understanding",
  "application",
  "qualification",
  "enrollment",
  "fulfillment",
  "outcome",
] as const;

export type DiagnosticStage = (typeof EARLIEST_BREAK_DIAGNOSTIC)[number];

export type StageHealth = "ok" | "weak" | "unknown";
