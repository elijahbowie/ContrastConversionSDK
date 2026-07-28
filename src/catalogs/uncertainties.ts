export const NINE_UNCERTAINTIES = [
  {
    id: "problem",
    name: "Problem uncertainty",
    buyerQuestion: "Is this really the issue?",
  },
  {
    id: "priority",
    name: "Priority uncertainty",
    buyerQuestion: "Does it matter enough to address now?",
  },
  {
    id: "causal",
    name: "Causal uncertainty",
    buyerQuestion: "What is actually creating the result?",
  },
  {
    id: "mechanism",
    name: "Mechanism uncertainty",
    buyerQuestion: "Why should this method work?",
  },
  {
    id: "provider",
    name: "Provider uncertainty",
    buyerQuestion: "Why should I trust this company?",
  },
  {
    id: "identity",
    name: "Identity uncertainty",
    buyerQuestion: "Does this work for someone like me?",
  },
  {
    id: "implementation",
    name: "Implementation uncertainty",
    buyerQuestion: "Can I realistically execute this?",
  },
  {
    id: "economic",
    name: "Economic uncertainty",
    buyerQuestion: "Is the investment justified?",
  },
  {
    id: "safety",
    name: "Safety uncertainty",
    buyerQuestion: "What happens if this goes badly?",
  },
] as const;

export type UncertaintyId = (typeof NINE_UNCERTAINTIES)[number]["id"];

/** System §15 — 8 buyer questions (not a join to the nine uncertainties). */
export const EVIDENCE_MATRIX = [
  {
    id: "problem_real",
    buyerUncertainty: "Is the problem real?",
    mostUsefulEvidence: "Data, diagnosis, pattern evidence",
  },
  {
    id: "mechanism_sense",
    buyerUncertainty: "Does this mechanism make sense?",
    mostUsefulEvidence: "Demonstrations, process evidence",
  },
  {
    id: "does_it_work",
    buyerUncertainty: "Does it work?",
    mostUsefulEvidence: "Case studies, measured outcomes",
  },
  {
    id: "like_me",
    buyerUncertainty: "Does it work for someone like me?",
    mostUsefulEvidence: "Identity and segment-matched proof",
  },
  {
    id: "can_implement",
    buyerUncertainty: "Can I implement it?",
    mostUsefulEvidence: "Onboarding evidence, milestones, support",
  },
  {
    id: "trust_seller",
    buyerUncertainty: "Can I trust the seller?",
    mostUsefulEvidence: "Transparency, artifacts, track record",
  },
  {
    id: "repeatable",
    buyerUncertainty: "Is the result repeatable?",
    mostUsefulEvidence: "Multiple cases, mechanism consistency",
  },
  {
    id: "what_goes_wrong",
    buyerUncertainty: "What could go wrong?",
    mostUsefulEvidence: "Limitations, risks, failure conditions",
  },
] as const;

export type EvidenceMatrixId = (typeof EVIDENCE_MATRIX)[number]["id"];
