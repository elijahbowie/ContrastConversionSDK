import { describe, expect, it } from "vitest";
import {
  EVIDENCE_MATRIX,
  NINE_UNCERTAINTIES,
  lookupEvidenceMatrix,
} from "../src/index.js";

describe("evidence-matrix", () => {
  it("all 8 ids return exact evidence strings", () => {
    for (const row of EVIDENCE_MATRIX) {
      const r = lookupEvidenceMatrix(row.id);
      expect(r.ok && r.value).toEqual({
        buyerUncertainty: row.buyerUncertainty,
        mostUsefulEvidence: row.mostUsefulEvidence,
      });
    }
  });

  it("nine-uncertainty ids are NOT valid matrix keys", () => {
    for (const u of NINE_UNCERTAINTIES) {
      const r = lookupEvidenceMatrix(u.id);
      expect(r.ok).toBe(false);
    }
  });
});
