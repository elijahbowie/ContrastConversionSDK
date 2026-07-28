import {
  OFFER_READINESS_BANDS,
  type OfferReadinessBand,
} from "../catalogs/offer-readiness.js";
import { type Result, zodToIssues } from "../result.js";
import {
  OfferReadinessScoresSchema,
  type OfferReadinessScores,
} from "../schemas/common.js";

export function scoreOfferReadiness(
  scores: unknown,
): Result<{
  total: number;
  band: OfferReadinessBand;
  recommendation: string;
}> {
  const parsed = OfferReadinessScoresSchema.safeParse(scores);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  const s = parsed.data;
  const total =
    s.outcomeClarity +
    s.buyerClarity +
    s.problemRecognition +
    s.deliveryStandardization +
    s.scopeClarity +
    s.mechanismExplainability +
    s.proofQuality +
    s.buyerSelfDiagnosis +
    s.fulfillmentDependence +
    s.riskReversal;

  const bandEntry = OFFER_READINESS_BANDS.find(
    (b) => total >= b.min && total <= b.max,
  );
  if (!bandEntry) {
    return {
      ok: false,
      issues: [
        {
          path: "",
          code: "SCHEMA",
          message: `No offer readiness band for total ${total}`,
          severity: "error",
        },
      ],
    };
  }
  return {
    ok: true,
    value: {
      total,
      band: bandEntry.band,
      recommendation: bandEntry.recommendation,
    },
  };
}

export type { OfferReadinessScores };
