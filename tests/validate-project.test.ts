import { describe, expect, it } from "vitest";
import {
  createProject,
  createToleratedReality,
  validateProject,
} from "../src/index.js";

const readyScores = {
  outcomeClarity: 2 as const,
  buyerClarity: 2 as const,
  problemRecognition: 2 as const,
  deliveryStandardization: 2 as const,
  scopeClarity: 2 as const,
  mechanismExplainability: 2 as const,
  proofQuality: 2 as const,
  buyerSelfDiagnosis: 2 as const,
  fulfillmentDependence: 2 as const,
  riskReversal: 2 as const,
};

describe("validate-project", () => {
  it("missing steps ok", () => {
    const project = createProject({ name: "Empty" });
    const r = validateProject(project);
    expect(r.ok).toBe(true);
  });

  it("invalid present step fails", () => {
    const project = createProject({ name: "Bad" });
    project.steps.toleratedReality = createToleratedReality({ audience: "x" });
    const r = validateProject(project, { mode: "strict" });
    expect(r.ok).toBe(false);
  });

  it("readiness on Result.offerReadiness only when score ok", () => {
    const project = createProject({ name: "Ready" });
    project.system = { offerReadiness: readyScores };
    const r = validateProject(project);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.offerReadiness?.band).toBe("no_call");
    }
  });

  it("ethics fail merges errors", () => {
    const project = createProject({ name: "Ethics" });
    project.system = {
      ethicalTests: {
        morningAfter: false,
        symmetry: true,
        direction: true,
        fulfillment: true,
      },
    };
    const r = validateProject(project, { mode: "strict" });
    expect(r.ok).toBe(false);
  });

  it("SCHEMA readiness leaves offerReadiness unset", () => {
    const project = createProject({ name: "BadReady" });
    project.system = {
      offerReadiness: {
        ...readyScores,
        outcomeClarity: 3 as unknown as 0 | 1 | 2,
      },
    };
    // Project schema will reject parse first — SCHEMA stop
    const r = validateProject(project);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.issues.some((i) => i.code === "SCHEMA")).toBe(true);
    }
  });
});
