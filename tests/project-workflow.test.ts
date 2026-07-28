import { describe, expect, it } from "vitest";
import {
  createProject,
  createToleratedReality,
  setProjectStep,
  getProjectProgress,
  validateProjectStep,
} from "../src/index.js";

const validReality = createToleratedReality({
  audience: "Consultants",
  desiredResult: "More applications",
  toleratedReality: "Engagement without applications",
  copingBehavior: "More content",
  defaultExplanation: "Need more convincing",
  hiddenCost: "No decision readiness",
  preliminaryAlternativeDiagnosis: { not: "content", but: "recognition" },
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

describe("project workflow", () => {
  it("set bumps updatedAt and leaves original unchanged", () => {
    const project = createProject({ name: "Workflow" });
    const before = project.meta.updatedAt;
    const set = setProjectStep(project, 1, validReality);
    expect(set.ok).toBe(true);
    if (!set.ok) return;
    expect(set.value.meta.updatedAt >= before).toBe(true);
    expect(project.steps.toleratedReality).toBeUndefined();
    expect(set.value.steps.toleratedReality).toBeDefined();
  });

  it("wrong-type doc fails draft SCHEMA and leaves steps unchanged", () => {
    const project = createProject({ name: "Poison" });
    // Wrong type (not empty strings — draft treats empties as ok+warnings)
    const set = setProjectStep(project, 1, {
      audience: 42,
      preliminaryAlternativeDiagnosis: "nope",
    });
    expect(set.ok).toBe(false);
    if (!set.ok) {
      expect(set.issues.some((i) => i.code === "SCHEMA")).toBe(true);
    }
    expect(project.steps.toleratedReality).toBeUndefined();
  });

  it("unknown step returns SCHEMA", () => {
    const project = createProject({ name: "Unknown" });
    const set = setProjectStep(project, 99, validReality);
    expect(set.ok).toBe(false);
    if (!set.ok) {
      expect(set.issues.some((i) => i.code === "SCHEMA")).toBe(true);
      expect(set.issues.some((i) => i.message === "Unknown step")).toBe(true);
    }
  });

  it("progress empty then present after valid set", () => {
    const project = createProject({ name: "Progress" });
    const empty = getProjectProgress(project);
    expect(empty.ok).toBe(true);
    if (!empty.ok) return;
    expect(empty.value.presentCount).toBe(0);
    expect(empty.value.total).toBe(14);

    const set = setProjectStep(project, "toleratedReality", validReality);
    expect(set.ok).toBe(true);
    if (!set.ok) return;

    const progress = getProjectProgress(set.value);
    expect(progress.ok).toBe(true);
    if (!progress.ok) return;
    expect(progress.value.presentCount).toBe(1);
    const step1 = progress.value.steps.find((s) => s.n === 1);
    expect(step1?.present).toBe(true);
    expect(step1?.validation?.ok).toBe(true);
  });

  it("validateProjectStep absent returns SCHEMA", () => {
    const project = createProject({ name: "Absent" });
    const result = validateProjectStep(project, 1);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.some((i) => i.message === "Step not present")).toBe(
        true,
      );
      expect(result.issues.some((i) => i.code === "SCHEMA")).toBe(true);
    }
  });
});
