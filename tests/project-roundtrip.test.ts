import { describe, expect, it } from "vitest";
import {
  createAudienceJourney,
  createContrastAssets,
  createProject,
  createToleratedReality,
  getProjectProgress,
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

  it("default contrastAssets proofAssets optional slots survive serialize→parse", () => {
    const project = createProject({ name: "AssetsRoundtrip" });
    project.steps.contrastAssets = createContrastAssets();
    project.meta.createdAt = "2024-01-01T00:00:00.000Z";
    project.meta.updatedAt = "2024-01-01T00:00:00.000Z";

    const json = serializeProject(project);
    expect(json.ok).toBe(true);
    if (!json.ok) return;
    const again = parseProject(json.value);
    expect(again.ok).toBe(true);
    if (!again.ok) return;
    expect(again.value.steps.contrastAssets?.proofAssets[0]).toEqual(
      project.steps.contrastAssets?.proofAssets[0],
    );
    expect(again.value.steps.contrastAssets?.proofAssets[1]).toBeUndefined();
    expect(again.value.steps.contrastAssets?.proofAssets[2]).toBeUndefined();
  });

  it("parseProject coerces proofAssets null slots to undefined", () => {
    const project = createProject({ name: "NullSlots" });
    project.steps.contrastAssets = createContrastAssets();
    project.meta.createdAt = "2024-01-01T00:00:00.000Z";
    project.meta.updatedAt = "2024-01-01T00:00:00.000Z";
    const json = serializeProject(project);
    expect(json.ok).toBe(true);
    if (!json.ok) return;
    // Force the pre-fix failure mode: optional slots as JSON null
    const parsedRaw = JSON.parse(json.value) as {
      steps: { contrastAssets: { proofAssets: unknown[] } };
    };
    parsedRaw.steps.contrastAssets.proofAssets[1] = null;
    parsedRaw.steps.contrastAssets.proofAssets[2] = null;
    const again = parseProject(JSON.stringify(parsedRaw));
    expect(again.ok).toBe(true);
    if (!again.ok) return;
    expect(again.value.steps.contrastAssets?.proofAssets[1]).toBeUndefined();
    expect(again.value.steps.contrastAssets?.proofAssets[2]).toBeUndefined();
  });

  it("partial stageAssets survives serialize→parse and draft progress", () => {
    const project = createProject({ name: "PartialStageAssets" });
    project.steps.audienceJourney = createAudienceJourney({
      startingBelief: "I need more content",
      recognitionMoment: "Engagement without applications",
      coreContradiction: "More content does not create readiness",
      oldBeliefToWeaken: "Volume wins",
      mechanismUnderstanding: {
        cause: "Missing recognition",
        effect: "No decision",
      },
      newCategory: "Contrast diagnosis",
      proofRequired: "Case evidence",
      preOfferBelief: "Recognition before persuasion",
      decisionContrast: ["stay", "wait", "act"],
      finalEmotionalState: { shouldFeel: "clear", notFeel: "confused" },
      stageAssets: { join_reality: "asset-1" },
    });
    project.meta.createdAt = "2024-01-01T00:00:00.000Z";
    project.meta.updatedAt = "2024-01-01T00:00:00.000Z";

    const json = serializeProject(project);
    expect(json.ok).toBe(true);
    if (!json.ok) return;
    const again = parseProject(json.value);
    expect(again.ok).toBe(true);
    if (!again.ok) return;

    const progress = getProjectProgress(again.value, { mode: "draft" });
    expect(progress.ok).toBe(true);
    if (!progress.ok) return;
    const journey = progress.value.steps.find(
      (s) => s.projectKey === "audienceJourney",
    );
    expect(journey?.present).toBe(true);
    expect(journey?.validation?.ok).toBe(true);
  });
});
