import { describe, expect, it } from "vitest";
import {
  createMechanismDiagnosis,
  createProject,
  createToleratedReality,
  serializeProject,
  SKELETON_SECTIONS,
  createPresentationSkeleton,
  createCentralFrameThesis,
} from "../src/index.js";
import { CATALOG_IDS, getCatalog } from "../src/mcp/catalogs.js";
import { resultToToolContent } from "../src/mcp/result-to-content.js";
import { runTool, TOOL_DEFS, TOOL_NAMES } from "../src/mcp/tools.js";

const offerScores = {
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
} as const;

const beliefScores = {
  recognition: 5,
  relevance: 5,
  contradiction: 5,
  mechanism: 5,
  proof: 5,
  category: 5,
  possibility: 5,
  offerFit: 5,
  qualification: 5,
  decision: 5,
} as const;

const reality = createToleratedReality({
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

const mechanism = createMechanismDiagnosis({
  validatedToleratedReality: "Engagement without applications",
  currentCopingBehavior: "More content",
  defaultDiagnosis: "Need more convincing",
  bestSupportedMechanism: "Missing recognition",
  causalChain: {
    stages: ["Recognition missing", "Wrong category", "No decision"],
  },
  leveragePoint: "Install recognition before persuasion",
  mechanismTests: {
    explanatoryPower: true,
    repetition: true,
    failedAttemptFit: true,
    evidence: true,
    actionability: true,
    offerAlignment: true,
  },
  confidence: "high",
});

const thesis = createCentralFrameThesis({
  oldFrame: "They need more convincing content",
  expectedRealityIfCorrect: "More content would convert",
  contradictingEvidence: "Engagement high, applications low",
  betterMechanism: "Wrong diagnosis of buyer uncertainty",
  newFrame: "Recognition before persuasion",
  newSolutionCategory: "Contrast diagnosis presentation",
  centralThesis: "Conversion fails when recognition is missing",
  governingLine: "Recognition before persuasion closes deals",
  thesisLadder: {
    fullExplanation: "Buyers engage without recognizing the real constraint",
    coreArgument: "Recognition precedes persuasion",
    centralThesis: "Conversion fails when recognition is missing",
    governingLine: "Recognition before persuasion closes deals",
  },
  thesisTests: {
    specific: true,
    meaningfullyDifferent: true,
    supported: true,
    causal: true,
    actionable: true,
    aligned: true,
    compressible: true,
  },
  confidence: "high",
});

function parseContent(result: ReturnType<typeof runTool>): unknown {
  return JSON.parse(result.content[0]!.text);
}

const project = createProject({ name: "MCP Demo" });
const serialized = serializeProject(project);
if (!serialized.ok) {
  throw new Error("fixture serialize failed");
}

const SMOKE_ARGS: Record<(typeof TOOL_NAMES)[number], unknown> = {
  list_steps: {},
  get_step: { n: 1 },
  list_catalog: { catalog: "movements" },
  score_offer_readiness: offerScores,
  score_mechanism: mechanism,
  score_thesis: thesis,
  score_belief_shift: beliefScores,
  diagnose_earliest_break: {
    sequence: "repair",
    stages: { recognition: "ok" },
  },
  diagnose_funnel_failure: { id: "low_ad_response" },
  select_presentation_format: {
    beliefChangeRequired: "high",
    trustRequired: "moderate",
    implementationBeforeSale: false,
    offerComplexity: "moderate",
    audienceWarmth: "warm",
    goal: "convert",
  },
  lookup_evidence_matrix: { id: "problem_real" },
  evaluate_ethical_tests: {
    morningAfter: true,
    symmetry: true,
    direction: true,
    fulfillment: true,
  },
  evaluate_economic_comparison: {
    currentCost: 1,
    continuedCost: 2,
    opportunityCost: 3,
    interventionCost: 4,
    implementationBurden: 5,
    residualRisk: 6,
  },
  build_frame_to_offer_bridge: {
    currentInterpretation: "a",
    leadsToAttempts: "b",
    improvesButCannotResolve: {
      improves: "c",
      cannotResolve: "d",
      because: "e",
    },
    functionalReframe: "f",
    solutionMust: "g",
    methodDesignedAround: "h",
    mode: "draft",
  },
  validate_case_study: {
    startingCondition: "a",
    relevantContext: "b",
    previousAttempts: "c",
    oldDiagnosis: "d",
    newDiagnosis: "e",
    intervention: "f",
    resultAndLimitations: "g",
    mode: "draft",
  },
  validate_step: { step: 1, payload: reality, mode: "strict" },
  validate_project: { project, mode: "draft" },
  parse_project: { json: serialized.value },
  serialize_project: { project },
  create_project: { name: "Smoke" },
  assert_core_presentation_ready: { ...reality, mode: "strict" },
  classify_outcome_pattern: {
    implementation: "high",
    outcome: "strong",
  },
  create_step: {
    step: 1,
    partial: { audience: "Consultants" },
  },
  set_project_step: {
    project,
    step: 1,
    doc: reality,
  },
  get_project_progress: { project, mode: "draft" },
};

describe("mcp tools", () => {
  it("registers exactly 25 tools in table order", () => {
    expect(TOOL_NAMES).toHaveLength(25);
    expect(TOOL_DEFS).toHaveLength(25);
    expect(TOOL_NAMES[0]).toBe("list_steps");
    expect(TOOL_NAMES[19]).toBe("create_project");
    expect(TOOL_NAMES[20]).toBe("assert_core_presentation_ready");
    expect(TOOL_NAMES[21]).toBe("classify_outcome_pattern");
    expect(TOOL_NAMES[22]).toBe("create_step");
    expect(TOOL_NAMES[23]).toBe("set_project_step");
    expect(TOOL_NAMES[24]).toBe("get_project_progress");
  });

  it("table-driven smoke: every TOOL_NAMES entry runs without throw", () => {
    for (const name of TOOL_NAMES) {
      const out = runTool(name, SMOKE_ARGS[name]);
      expect(out.content[0]?.text).toBeTruthy();
      const body = parseContent(out) as { ok: boolean };
      expect(typeof body.ok).toBe("boolean");
    }
  });

  it("score_offer_readiness returns band", () => {
    const out = runTool("score_offer_readiness", offerScores);
    expect(out.isError).toBeUndefined();
    const body = parseContent(out) as {
      ok: true;
      value: { total: number; band: string };
    };
    expect(body.ok).toBe(true);
    expect(body.value.total).toBe(20);
    expect(body.value.band).toBe("no_call");
  });

  it("validate_step works for steps 1 and 7", () => {
    const r1 = runTool("validate_step", {
      step: 1,
      payload: reality,
      mode: "strict",
    });
    expect(r1.isError).toBeUndefined();
    expect((parseContent(r1) as { ok: boolean }).ok).toBe(true);

    const step7 = createPresentationSkeleton({
      totalDuration: "60m",
      desiredNextAction: "Apply",
      openingBelief: "Old",
      preOfferBelief: "New",
      finalDecisionQuestion: "Decide?",
      sectionMap: SKELETON_SECTIONS.map((section) => ({
        section,
        purpose: "p",
        requiredBeliefShift: "b",
        time: "5m",
      })),
      slides: [
        {
          slideNumber: 1,
          workingHeadline: "H",
          oneJob: "job",
          currentBelief: "a",
          newBelief: "b",
          asset: "c",
          evidence: "d",
          audienceInteraction: "e",
          transition: "f",
          estimatedTime: "2m",
        },
      ],
    });
    const r7 = runTool("validate_step", {
      step: 7,
      payload: step7,
      mode: "strict",
    });
    expect(r7.isError).toBeUndefined();
    expect((parseContent(r7) as { ok: boolean }).ok).toBe(true);
  });

  it("create_step returns full draft Result with warnings", () => {
    const out = runTool("create_step", {
      step: 1,
      partial: { audience: "Consultants" },
    });
    expect(out.isError).toBeUndefined();
    const body = parseContent(out) as {
      ok: true;
      value: { audience: string };
      warnings?: unknown[];
    };
    expect(body.ok).toBe(true);
    expect(body.value.audience).toBe("Consultants");
    expect((body.warnings?.length ?? 0) > 0).toBe(true);
  });

  it("assert_core_presentation_ready gates confidence", () => {
    const okOut = runTool("assert_core_presentation_ready", {
      ...reality,
      mode: "strict",
    });
    expect(okOut.isError).toBeUndefined();
    expect((parseContent(okOut) as { ok: boolean }).ok).toBe(true);

    const blocked = runTool("assert_core_presentation_ready", {
      ...reality,
      confidence: "low",
      mode: "strict",
    });
    expect(blocked.isError).toBe(true);
  });

  it("sets isError on schema/tool failures", () => {
    const out = runTool("diagnose_funnel_failure", { id: "not_a_real_id" });
    expect(out.isError).toBe(true);
    const body = parseContent(out) as { ok: false };
    expect(body.ok).toBe(false);
  });

  it("get_step n:15 returns isError SCHEMA without throwing", () => {
    expect(() => runTool("get_step", { n: 15 })).not.toThrow();
    const out = runTool("get_step", { n: 15 });
    expect(out.isError).toBe(true);
    const payload = JSON.parse(out.content[0]!.text) as {
      ok: boolean;
      issues: Array<{ code: string }>;
    };
    expect(payload.ok).toBe(false);
    expect(payload.issues.some((i) => i.code === "SCHEMA")).toBe(true);
  });

  it("does not set isError on success including null earliest-break", () => {
    const out = runTool("diagnose_earliest_break", {
      sequence: "repair",
      stages: { recognition: "ok", contradiction: "ok" },
    });
    expect(out.isError).toBeUndefined();
    const body = parseContent(out) as { ok: true; value: null };
    expect(body.ok).toBe(true);
    expect(body.value).toBeNull();
  });

  it("returns all 15 catalogs", () => {
    expect(CATALOG_IDS).toHaveLength(15);
    for (const id of CATALOG_IDS) {
      const r = getCatalog(id);
      expect(r.ok).toBe(true);
      const tool = runTool("list_catalog", { catalog: id });
      expect(tool.isError).toBeUndefined();
      expect((parseContent(tool) as { ok: boolean }).ok).toBe(true);
    }
  });

  it("formats catalog omits when and alternatives", () => {
    const r = getCatalog("formats");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const value = r.value as {
      formats: unknown[];
      rules: Array<Record<string, unknown>>;
    };
    expect(Array.isArray(value.formats)).toBe(true);
    expect(value.rules.length).toBeGreaterThan(0);
    for (const rule of value.rules) {
      expect(rule).toHaveProperty("n");
      expect(rule).toHaveProperty("primary");
      expect(rule).toHaveProperty("label");
      expect(rule).not.toHaveProperty("when");
      expect(rule).not.toHaveProperty("alternatives");
    }
  });

  it("frameworks catalog includes journey/spine/skeleton extras", () => {
    const r = getCatalog("frameworks");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const value = r.value as Record<string, unknown>;
    expect(value).toHaveProperty("frameworks");
    expect(value).toHaveProperty("journeyStages");
    expect(value).toHaveProperty("spineSections");
    expect(value).toHaveProperty("skeletonSections");
  });

  it("create_project wraps non-Result as ok value", () => {
    const out = runTool("create_project", { name: "MCP Demo" });
    expect(out.isError).toBeUndefined();
    const body = parseContent(out) as {
      ok: true;
      value: { meta: { name: string }; schemaVersion: number };
    };
    expect(body.ok).toBe(true);
    expect(body.value.meta.name).toBe("MCP Demo");
    expect(body.value.schemaVersion).toBe(1);
  });

  it("serialize_project passes through Result", () => {
    const p = createProject({ name: "Ser" });
    const direct = serializeProject(p);
    const out = runTool("serialize_project", { project: p });
    expect(out.isError).toBeUndefined();
    expect(parseContent(out)).toEqual(direct);
  });

  it("resultToToolContent marks failures only", () => {
    const ok = resultToToolContent({ ok: true, value: { a: 1 } });
    expect(ok.isError).toBeUndefined();
    const fail = resultToToolContent({
      ok: false,
      issues: [
        {
          path: "",
          code: "SCHEMA",
          message: "x",
          severity: "error",
        },
      ],
    });
    expect(fail.isError).toBe(true);
  });

  it("list_steps returns STEPS", () => {
    const out = runTool("list_steps", {});
    const body = parseContent(out) as { ok: true; value: unknown[] };
    expect(body.ok).toBe(true);
    expect(body.value).toHaveLength(14);
  });
});
