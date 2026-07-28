export const FUNNEL_FAILURES = [
  {
    id: "low_ad_response",
    symptom: "Low ad response",
    causes: [
      "weak recognition",
      "generic contrast",
      "wrong audience",
      "low relevance",
      "unbelievable claim",
    ],
  },
  {
    id: "strong_clicks_weak_page",
    symptom: "Strong clicks, weak page engagement",
    causes: [
      "message mismatch",
      "slow opening",
      "excessive abstraction",
      "premature product presentation",
    ],
  },
  {
    id: "strong_diagnosis_weak_mechanism",
    symptom: "Strong diagnosis consumption, weak mechanism consumption",
    causes: [
      "buyer agrees but does not care enough",
      "cost remains unclear",
      "transition is weak",
    ],
  },
  {
    id: "strong_mechanism_weak_proof",
    symptom: "Strong mechanism consumption, weak proof engagement",
    causes: [
      "mechanism feels theoretical",
      "proof appears generic",
      "proof is difficult to navigate",
    ],
  },
  {
    id: "strong_proof_weak_offer",
    symptom: "Strong proof engagement, weak offer views",
    causes: [
      "offer bridge incomplete",
      "prospect sees value but not necessity",
      "fit remains unclear",
    ],
  },
  {
    id: "strong_offer_weak_checkout",
    symptom: "Strong offer views, weak checkout starts",
    causes: [
      "economic uncertainty",
      "implementation uncertainty",
      "unclear scope",
      "poor risk reversal",
    ],
  },
  {
    id: "strong_checkout_weak_purchase",
    symptom: "Strong checkout starts, weak purchases",
    causes: [
      "payment friction",
      "unexpected terms",
      "lack of trust",
      "procurement barriers",
      "inadequate payment options",
    ],
  },
  {
    id: "strong_purchase_high_refunds",
    symptom: "Strong purchases, high refunds",
    causes: [
      "weak qualification",
      "overpromising",
      "poor onboarding",
      "offer-delivery mismatch",
      "hidden implementation demands",
    ],
  },
] as const;

export type FunnelFailureId = (typeof FUNNEL_FAILURES)[number]["id"];
