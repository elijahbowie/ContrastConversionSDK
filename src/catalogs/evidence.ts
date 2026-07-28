/** Builder evidence hierarchy (strongest → weakest). Do not merge with PROOF_LADDER_SYSTEM. */
export const EVIDENCE_HIERARCHY_BUILDER = [
  "Direct audience behavior",
  "Customer or client cases",
  "Internal business data",
  "Demonstrations",
  "Credible external research",
  "Analogies",
  "Personal opinion",
] as const;

/** System proof ladder (level 1 → 7). Do not merge with EVIDENCE_HIERARCHY_BUILDER. */
export const PROOF_LADDER_SYSTEM = [
  "Logical proof",
  "Demonstration proof",
  "Artifact proof",
  "Case proof",
  "Identity proof",
  "Constraint proof",
  "Replication proof",
] as const;
