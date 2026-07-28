import { describe, expect, it } from "vitest";
import { scoreBeliefShift } from "../src/index.js";

describe("belief-shift-bands", () => {
  const cases: [number, string][] = [
    [50, "strong"],
    [45, "strong"],
    [44, "effective"],
    [40, "effective"],
    [39, "promising"],
    [35, "promising"],
    [34, "failing_shifts"],
    [30, "failing_shifts"],
    [29, "revisit_architecture"],
    [10, "revisit_architecture"],
  ];

  for (const [total, band] of cases) {
    it(`total ${total} → ${band}`, () => {
      const dims = [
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
      const scores = Object.fromEntries(dims.map((d) => [d, 1])) as Record<
        (typeof dims)[number],
        number
      >;
      let remaining = total - 10;
      let i = 0;
      while (remaining > 0) {
        const d = dims[i % 10]!;
        if (scores[d] < 5) {
          scores[d] += 1;
          remaining -= 1;
        }
        i += 1;
        if (i > 1000) break;
      }
      const sum = Object.values(scores).reduce((a, b) => a + b, 0);
      expect(sum).toBe(total);
      const r = scoreBeliefShift(scores);
      expect(r.ok && r.value.total).toBe(total);
      expect(r.ok && r.value.band).toBe(band);
    });
  }
});
