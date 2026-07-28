import { describe, expect, it } from "vitest";
import {
  createPresentationSkeleton,
  createProject,
  createToleratedReality,
  serializeProject,
  SKELETON_SECTIONS,
} from "../src/index.js";
import { CATALOG_IDS, getCatalog } from "../src/mcp/catalogs.js";
import { resultToToolContent } from "../src/mcp/result-to-content.js";
import { runTool, TOOL_NAMES } from "../src/mcp/tools.js";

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

function parseContent(result: ReturnType<typeof runTool>): unknown {
  return JSON.parse(result.content[0]!.text);
}

describe("mcp tools", () => {
  it("registers exactly 20 tools in table order", () => {
    expect(TOOL_NAMES).toHaveLength(20);
    expect(TOOL_NAMES[0]).toBe("list_steps");
    expect(TOOL_NAMES[19]).toBe("create_project");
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
    const step1 = createToleratedReality({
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
    const r1 = runTool("validate_step", {
      step: 1,
      payload: step1,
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

  it("sets isError on schema/tool failures", () => {
    const out = runTool("diagnose_funnel_failure", { id: "not_a_real_id" });
    expect(out.isError).toBe(true);
    const body = parseContent(out) as { ok: false };
    expect(body.ok).toBe(false);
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
    const project = createProject({ name: "Ser" });
    const direct = serializeProject(project);
    const out = runTool("serialize_project", { project });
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
