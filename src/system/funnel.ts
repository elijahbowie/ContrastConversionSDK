import {
  FUNNEL_FAILURES,
  type FunnelFailureId,
} from "../catalogs/funnel-failures.js";
import { type Result } from "../result.js";

export function diagnoseFunnelFailure(
  id: string,
): Result<{ symptom: string; causes: string[] }> {
  const row = FUNNEL_FAILURES.find((r) => r.id === id);
  if (!row) {
    return {
      ok: false,
      issues: [
        {
          path: "id",
          code: "SCHEMA",
          message: `Unknown funnel failure id: ${id}`,
          severity: "error",
        },
      ],
    };
  }
  return {
    ok: true,
    value: {
      symptom: row.symptom,
      causes: [...row.causes],
    },
  };
}

export type { FunnelFailureId };
