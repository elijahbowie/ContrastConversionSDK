/**
 * Minimal project workflow demo.
 *
 * Run: npx tsx examples/node-workflow.ts
 */
import {
  createProject,
  createToleratedReality,
  getProjectProgress,
  scoreOfferReadiness,
  setProjectStep,
  validateProject,
} from "../src/index.js";

const project = createProject({ name: "Node workflow demo" });

const reality = createToleratedReality({
  audience: "Established consultants",
  desiredResult: "More qualified applications from webinars",
  toleratedReality: "High engagement without applications",
  copingBehavior: "Add more content and urgency",
  defaultExplanation: "Need more convincing",
  hiddenCost: "Audience never reaches decision readiness",
  preliminaryAlternativeDiagnosis: {
    not: "a content problem",
    but: "a recognition / frame problem",
  },
  hypothesis: "Buyers leave without a new diagnosis",
  tests: {
    frequency: true,
    recognition: true,
    cost: true,
    normalization: true,
    mechanismRelevance: true,
  },
  confidence: "high",
});

const withStep = setProjectStep(project, 1, reality);
if (!withStep.ok) {
  console.error("setProjectStep failed", withStep.issues);
  process.exit(1);
}

const progress = getProjectProgress(withStep.value);
if (!progress.ok) {
  console.error("getProjectProgress failed", progress.issues);
  process.exit(1);
}

const validated = validateProject(withStep.value, { mode: "draft" });
if (!validated.ok) {
  console.error("validateProject failed", validated.issues);
  process.exit(1);
}

const readiness = scoreOfferReadiness({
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
});
if (!readiness.ok) {
  console.error("scoreOfferReadiness failed", readiness.issues);
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      presentCount: progress.value.presentCount,
      projectOk: validated.ok,
      offerBand: readiness.value.band,
    },
    null,
    2,
  ),
);
