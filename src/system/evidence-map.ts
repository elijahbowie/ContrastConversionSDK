import {
  EVIDENCE_MATRIX,
  type EvidenceMatrixId,
} from "../catalogs/uncertainties.js";
import { type Result } from "../result.js";

export function lookupEvidenceMatrix(
  id: string,
): Result<{ buyerUncertainty: string; mostUsefulEvidence: string }> {
  const row = EVIDENCE_MATRIX.find((r) => r.id === id);
  if (!row) {
    return {
      ok: false,
      issues: [
        {
          path: "id",
          code: "SCHEMA",
          message: `Unknown evidence matrix id: ${id}`,
          severity: "error",
        },
      ],
    };
  }
  return {
    ok: true,
    value: {
      buyerUncertainty: row.buyerUncertainty,
      mostUsefulEvidence: row.mostUsefulEvidence,
    },
  };
}

export type { EvidenceMatrixId };
