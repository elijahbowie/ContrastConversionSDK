import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  assertCorePresentationReady,
  createToleratedReality,
  validateToleratedReality,
} from "../src/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(
  readFileSync(
    join(__dirname, "fixtures/step01-webinar-consultants.json"),
    "utf8",
  ),
);

describe("step01", () => {
  it("parses Builder webinar consultants example", () => {
    const result = validateToleratedReality(fixture);
    expect(result.ok).toBe(true);
  });

  it("fails when one test is false", () => {
    const doc = createToleratedReality({
      ...fixture,
      tests: { ...fixture.tests, frequency: false },
    });
    const result = validateToleratedReality(doc);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.some((i) => i.path === "tests.frequency")).toBe(
        true,
      );
    }
  });

  it("GATE_BLOCKED when confidence is low for core presentation", () => {
    const doc = { ...fixture, confidence: "low" as const };
    const result = assertCorePresentationReady(doc);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(
        result.issues.some(
          (i) => i.code === "GATE_BLOCKED" && i.path === "confidence",
        ),
      ).toBe(true);
    }
  });
});
