import { describe, expect, it } from "vitest";
import {
  createToleratedReality,
  validateToleratedReality,
} from "../src/index.js";

describe("draft-strict", () => {
  it("incomplete Step1: draft ok with warnings; strict not ok", () => {
    const doc = createToleratedReality({
      audience: "Consultants",
    });
    const draft = validateToleratedReality(doc, { mode: "draft" });
    expect(draft.ok).toBe(true);
    if (draft.ok) {
      expect((draft.warnings?.length ?? 0) > 0).toBe(true);
    }
    const strict = validateToleratedReality(doc, { mode: "strict" });
    expect(strict.ok).toBe(false);
  });
});
