import { describe, expect, it } from "vitest";
import { createScaleBrief, validateScaleBrief } from "../src/index.js";

const base = () =>
  createScaleBrief({
    coreThesis: "Thesis",
    nonNegotiableMechanism: "Mech",
    governingLines: ["line one", "line two", "line three"],
    coreModules: ["1", "2", "3", "4", "5"],
    formatsToCreate: ["webinar", "workshop", "vsl"],
    purposeOfEachFormat: { webinar: "convert" },
    approvedAdaptations: "tone only",
    elementsThatMustNotChange: ["mechanism"],
    facilitationStandards: "standards",
    proofLibraryCategories: ["cases"],
    repurposingMatrix: [{ source: "webinar", targets: ["vsl"] }],
    versionControlSystem: "git",
    qualityOwner: "Owner",
  });

describe("step13", () => {
  it("fails when governingLines ≠ 3", () => {
    const invalid = {
      ...base(),
      governingLines: ["only", "two"] as unknown as [string, string, string],
    };
    expect(validateScaleBrief(invalid).ok).toBe(false);
  });

  it("fails when coreModules ≠ 5", () => {
    const doc = base();
    doc.coreModules = ["1", "2", "3"];
    expect(validateScaleBrief(doc).ok).toBe(false);
  });

  it("fails when formatsToCreate ≠ 3", () => {
    const doc = base();
    doc.formatsToCreate = ["webinar"];
    expect(validateScaleBrief(doc).ok).toBe(false);
  });
});
