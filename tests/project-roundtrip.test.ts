import { describe, expect, it } from "vitest";
import {
  createProject,
  createToleratedReality,
  parseProject,
  serializeProject,
} from "../src/index.js";

describe("project-roundtrip", () => {
  it("create→fill step1+readiness→serialize→parse deep-equal", () => {
    const project = createProject({ name: "Roundtrip" });
    project.steps.toleratedReality = createToleratedReality({
      audience: "Established consultants",
      desiredResult: "More applications",
      toleratedReality: "Engagement without applications",
      copingBehavior: "More content",
      defaultExplanation: "Need more convincing",
      hiddenCost: "No decision readiness",
      preliminaryAlternativeDiagnosis: {
        not: "content",
        but: "recognition",
      },
      hypothesis: "Missing diagnosis",
      tests: {
        frequency: true,
        recognition: true,
        cost: true,
        normalization: true,
        mechanismRelevance: true,
      },
      confidence: "high",
    });
    project.system = {
      offerReadiness: {
        outcomeClarity: 2,
        buyerClarity: 2,
        problemRecognition: 2,
        deliveryStandardization: 2,
        scopeClarity: 2,
        mechanismExplainability: 2,
        proofQuality: 2,
        buyerSelfDiagnosis: 2,
        fulfillmentDependence: 2,
        riskReversal: 2,
      },
    };
    project.meta.createdAt = "2024-01-01T00:00:00.000Z";
    project.meta.updatedAt = "2024-01-01T00:00:00.000Z";

    const json = serializeProject(project);
    expect(json.ok).toBe(true);
    if (!json.ok) return;
    const again = parseProject(json.value);
    expect(again.ok).toBe(true);
    if (!again.ok) return;
    expect(again.value).toEqual(project);
  });
});
