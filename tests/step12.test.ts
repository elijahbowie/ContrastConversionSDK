import { describe, expect, it } from "vitest";
import {
  createOptimizationRecord,
  diagnoseEarliestBreak,
  validateOptimizationRecord,
} from "../src/index.js";

describe("step12", () => {
  it("earliest weak Mechanism with upstream ok → Mechanism", () => {
    const result = diagnoseEarliestBreak({
      sequence: "repair",
      stages: {
        recognition: "ok",
        contradiction: "ok",
        mechanism: "weak",
        proof: "weak",
      },
    });
    expect(result.ok && result.value).toEqual({ stage: "mechanism" });
  });

  const filledStrings = {
    eventDate: "x",
    audienceSource: "x",
    recognitionEvidence: "x",
    mechanismRecall: "x",
    categoryAcceptance: "x",
    earliestWeakStage: "x",
    supportingAudienceLanguage: "x",
    currentHypothesis: "x",
    oneChangeForNextIteration: "x",
    guardrailMetric: "x",
  };

  const metricCases: { path: string; patch: Record<string, unknown> }[] = [
    { path: "registrants", patch: { registrants: Number.POSITIVE_INFINITY } },
    { path: "registrants", patch: { registrants: Number.NaN } },
    { path: "attendees", patch: { attendees: Number.POSITIVE_INFINITY } },
    { path: "ctaClicks", patch: { ctaClicks: Number.POSITIVE_INFINITY } },
    { path: "applications", patch: { applications: Number.POSITIVE_INFINITY } },
    {
      path: "qualifiedApplications",
      patch: { qualifiedApplications: Number.POSITIVE_INFINITY },
    },
    { path: "callsBooked", patch: { callsBooked: Number.POSITIVE_INFINITY } },
    { path: "sales", patch: { sales: Number.POSITIVE_INFINITY } },
    { path: "cashCollected", patch: { cashCollected: Number.POSITIVE_INFINITY } },
    {
      path: "refundsOrCancellations",
      patch: { refundsOrCancellations: Number.POSITIVE_INFINITY },
    },
    {
      path: "retentionMilestones.opening",
      patch: {
        retentionMilestones: {
          opening: Number.POSITIVE_INFINITY,
          contradiction: 0,
          mechanism: 0,
          proof: 0,
          offer: 0,
        },
      },
    },
    {
      path: "retentionMilestones.contradiction",
      patch: {
        retentionMilestones: {
          opening: 0,
          contradiction: Number.POSITIVE_INFINITY,
          mechanism: 0,
          proof: 0,
          offer: 0,
        },
      },
    },
    {
      path: "retentionMilestones.mechanism",
      patch: {
        retentionMilestones: {
          opening: 0,
          contradiction: 0,
          mechanism: Number.POSITIVE_INFINITY,
          proof: 0,
          offer: 0,
        },
      },
    },
    {
      path: "retentionMilestones.proof",
      patch: {
        retentionMilestones: {
          opening: 0,
          contradiction: 0,
          mechanism: 0,
          proof: Number.POSITIVE_INFINITY,
          offer: 0,
        },
      },
    },
    {
      path: "retentionMilestones.offer",
      patch: {
        retentionMilestones: {
          opening: 0,
          contradiction: 0,
          mechanism: 0,
          proof: 0,
          offer: Number.POSITIVE_INFINITY,
        },
      },
    },
  ];

  it.each(metricCases)("SCHEMA rejects non-finite $path", ({ path, patch }) => {
    const doc = createOptimizationRecord({ ...filledStrings, ...patch });
    const result = validateOptimizationRecord(doc);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(
        result.issues.some((i) => i.code === "SCHEMA" && i.path === path),
      ).toBe(true);
    }
  });

  it("accepts finite metrics when strings filled", () => {
    const doc = createOptimizationRecord({ ...filledStrings, registrants: 3 });
    expect(validateOptimizationRecord(doc, { mode: "strict" }).ok).toBe(true);
  });
});
