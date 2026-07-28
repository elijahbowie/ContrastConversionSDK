import { describe, expect, it } from "vitest";
import { FUNNEL_FAILURES, diagnoseFunnelFailure } from "../src/index.js";

describe("funnel-failure", () => {
  it("all 8 symptoms; cause arrays deep-equal catalog", () => {
    expect(FUNNEL_FAILURES).toHaveLength(8);
    for (const row of FUNNEL_FAILURES) {
      const r = diagnoseFunnelFailure(row.id);
      expect(r.ok && r.value).toEqual({
        symptom: row.symptom,
        causes: [...row.causes],
      });
    }
  });
});
