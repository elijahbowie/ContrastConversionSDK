import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const LOCKED_TABLE = `| Field group / catalog | Source anchor |
|---|---|
| Step1 ToleratedReality fields | Builder \`#your-first-working-document\`, \`#build-a-tolerated-reality-hypothesis\`, \`#validate-it-with-five-tests\`, \`#use-confidence-levels\` |
| Step2 MechanismDiagnosis | Builder \`#the-step-2-working-document\`, \`#the-mechanism-test\` |
| Step3 CentralFrameThesis | Builder \`#the-step-3-working-document\`, \`#test-the-thesis-before-moving-forward\`, \`#the-thesis-ladder\` |
| Step4 ContrastProofChain | Builder \`#the-step-4-working-document\`, \`#build-three-kinds-of-contrast\` |
| Step5 AudienceJourney | Builder \`#the-step-5-working-document\`, \`#use-the-journey-framework\` |
| Step6 ContrastAssets | Builder \`#the-step-6-working-document\`, \`#the-six-core-assets\` |
| Step7 PresentationSkeleton | Builder \`#the-step-7-working-document\`, \`#use-the-spine-structure\` |
| Step8 SpokenArgument | Builder \`#step-8-working-document\`, \`#use-the-speak-sequence\` |
| Step9 VisualPlan | Builder \`#the-step-9-visual-planning-document\`, \`#the-deck-level-visual-system\` |
| Step10 Offer | Builder \`#the-step-10-working-document\`, \`#use-the-install-model\` |
| Step11 ValidationRecord + belief-shift | Builder \`#the-step-11-working-document\`, \`#the-belief-shift-scorecard\` |
| Step12 OptimizationRecord | Builder \`#the-step-12-operating-document\`, \`#use-the-signals-optimization-cycle\` |
| Step13 ScaleBrief | Builder \`#step-13-working-document\`, \`#use-the-scale-framework\` |
| Step14 FulfillmentFeedback | Builder \`#the-step-14-working-document\`, \`#use-the-results-framework\` |
| Offer readiness criteria/bands | System \`#not-every-high-ticket-offer-should-be-sold-without-calls\` |
| 14 movements (list + each) | System \`#the-contrast-sales-presentation\`, \`#movement-1-recognition\` … \`#movement-14-decision\` |
| Nine uncertainties | System \`#the-nine-types-of-buyer-uncertainty\` |
| Evidence matrix (8) | System \`#the-evidence-matrix\` |
| Proof ladder | System \`#the-proof-ladder\` |
| Evidence hierarchy | Builder \`#the-evidence-hierarchy\` |
| Funnel failures | System \`#funnel-failure-diagnostics\` |
| Ethical tests | System \`#the-four-ethical-tests\`, \`#the-morning-after-test\`, \`#the-symmetry-test\`, \`#the-direction-test\`, \`#the-fulfillment-test\` |
| Frame-to-Offer Bridge | System \`#the-frame-to-offer-bridge\` |
| Case study 7 | System \`#case-study-structure\` |
| Economic comparison | System \`#price-against-the-real-alternative\` (formula blockquote) |
| Format priority rules | **SDK convention** \`format_priority_v1\` derived from Builder \`#presentation-format-selection-guide\` + \`#a-practical-selection-matrix\` (not a verbatim table) |
| CausalChain unification | SDK convention mapping worksheet prompts → \`stages[]\` |
| Step11 7→10 map | SDK convention (worksheet vs \`#the-belief-shift-scorecard\`) |
| FRAMEWORKS acronyms | Builder sections \`#use-the-trace-method\`, \`#use-the-cause-method\`, \`#use-the-shift-process\`, \`#use-the-prove-process\`, \`#use-the-journey-framework\`, \`#use-the-asset-method\`, \`#use-the-spine-structure\`, \`#use-the-speak-sequence\`, \`#use-the-signal-process\`, \`#use-the-install-model\`, \`#use-the-tested-cycle\`, \`#use-the-signals-optimization-cycle\`, \`#use-the-scale-framework\`, \`#use-the-results-framework\` |`;

describe("traceability", () => {
  it("TRACEABILITY.md equals plan locked table", () => {
    const md = readFileSync(join(root, "docs/TRACEABILITY.md"), "utf8");
    // Strip leading H1 and blank line
    const body = md.replace(/^# TRACEABILITY\n\n/, "").trim();
    expect(body).toBe(LOCKED_TABLE.trim());
  });

  it("every #id in Builder/System columns exists in copied HTML", () => {
    const md = readFileSync(join(root, "docs/TRACEABILITY.md"), "utf8");
    const builder = readFileSync(
      join(root, "docs/source/presentation-builder.html"),
      "utf8",
    );
    const system = readFileSync(join(root, "docs/source/system.html"), "utf8");

    const ids: { id: string; source: "builder" | "system" }[] = [];
    for (const line of md.split("\n")) {
      if (!line.startsWith("|")) continue;
      const cells = line.split("|").map((c) => c.trim());
      const anchor = cells[2] ?? "";
      const isBuilder = anchor.includes("Builder");
      const isSystem = anchor.includes("System");
      const matches = [...anchor.matchAll(/#([a-z0-9-]+)/g)];
      for (const m of matches) {
        const id = m[1]!;
        if (isBuilder) ids.push({ id, source: "builder" });
        if (isSystem) ids.push({ id, source: "system" });
        // FRAMEWORKS / format lines that say Builder sections
        if (!isBuilder && !isSystem && anchor.includes("Builder")) {
          ids.push({ id, source: "builder" });
        }
      }
    }

    for (const { id, source } of ids) {
      const html = source === "builder" ? builder : system;
      expect(html.includes(`id="${id}"`), `missing ${source} #${id}`).toBe(
        true,
      );
    }
  });
});
