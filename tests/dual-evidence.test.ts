import { describe, expect, it } from "vitest";
import {
  EVIDENCE_HIERARCHY_BUILDER,
  PROOF_LADDER_SYSTEM,
} from "../src/index.js";

describe("dual-evidence", () => {
  it("hierarchies differ in first/last labels and both length 7", () => {
    expect(EVIDENCE_HIERARCHY_BUILDER).toHaveLength(7);
    expect(PROOF_LADDER_SYSTEM).toHaveLength(7);
    expect(EVIDENCE_HIERARCHY_BUILDER[0]).not.toBe(PROOF_LADDER_SYSTEM[0]);
    expect(EVIDENCE_HIERARCHY_BUILDER[6]).not.toBe(PROOF_LADDER_SYSTEM[6]);
  });
});
