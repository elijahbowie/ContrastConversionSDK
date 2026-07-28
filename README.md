# contrast-conversion

TypeScript SDK encoding the full Contrast Conversion method (Builder Steps 1–14 + System commercial rubrics) as Zod schemas, inlined catalogs, and Result-shaped validators/scorers.

**No UI. No LLM. No slide export. No copy generation** — pure schemas and scorers.

## Install

```bash
npm install contrast-conversion
```

## Quick examples

### Score offer readiness

```ts
import { scoreOfferReadiness } from "contrast-conversion";

const result = scoreOfferReadiness({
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

if (result.ok) {
  console.log(result.value.band); // "no_call"
  console.log(result.value.recommendation);
}
```

### Validate a central frame thesis

```ts
import {
  createCentralFrameThesis,
  validateCentralFrameThesis,
  scoreThesis,
} from "contrast-conversion";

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
    fullExplanation: "…",
    coreArgument: "…",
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

const validated = validateCentralFrameThesis(thesis);
const score = scoreThesis(thesis);
```

### Project round-trip

```ts
import {
  createProject,
  createToleratedReality,
  serializeProject,
  parseProject,
  validateProject,
} from "contrast-conversion";

const project = createProject({ name: "Consultant webinar" });
project.steps.toleratedReality = createToleratedReality({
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

const json = serializeProject(project);
if (json.ok) {
  const again = parseProject(json.value);
  if (again.ok) {
    const check = validateProject(again.value, { mode: "draft" });
    console.log(check.ok);
  }
}
```

## Validation modes

- **`strict` (default):** empty strings and unset checklist flags → `CHECK_FAILED` errors
- **`draft`:** empty/unset → `INCOMPLETE` warnings; `ok` stays true unless schema errors

Public helpers return `Result<T>` and never throw for method failures.

## MCP adapter (`contrast-conversion/mcp`)

Requires **Zod 4** (`zod@^4.4.3`) and Node **>=20**. The MCP entry is optional — install the peer when you want tool registration:

```bash
npm install contrast-conversion @modelcontextprotocol/server zod
```

```ts
import { McpServer } from "@modelcontextprotocol/server";
import { registerContrastConversionTools } from "contrast-conversion/mcp";

const server = new McpServer({ name: "contrast-conversion", version: "1.1.0" });
registerContrastConversionTools(server);
// 25 tools: catalogs, scorers, validators, project helpers, create_step, progress
```

Cloudflare Worker example (Agents `createMcpHandler`): see [`examples/mcp-server`](examples/mcp-server). Point [MCP Inspector](https://github.com/modelcontextprotocol/inspector) at `/mcp`.

**Also available via MCP:** `assert_core_presentation_ready`, `classify_outcome_pattern`, `create_step` (draft Result, no project mutation), `set_project_step`, `get_project_progress`.

**Still deferred (no dedicated tool):** `getPresentationMovements` — use `list_catalog` → `movements`.

## Source manuals

Copied into `docs/source/`. Field groups are anchored in `docs/TRACEABILITY.md`.


## Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Compile TypeScript to `dist/` |
| `npm test` | Run Vitest suite |
| `npm run test:watch` | Vitest watch mode |
| `npm run typecheck` | Typecheck without emit |
| `npx tsx examples/node-workflow.ts` | Project workflow demo (no local `tsx` dep) |

## API overview

Public surface is re-exported from `contrast-conversion` (`src/index.ts`):

- **Result types** — `Result`, `Issue`, `ValidateOptions`, confidence helpers
- **Catalogs** — steps, frameworks, movements, uncertainties, evidence, funnel failures, offer readiness, belief shift, formats
- **Zod schemas + types** — Builder steps 1–14 and System commercial rubrics
- **Step helpers** — `create*` / `validate*` / `score*` for each method step
- **System scorers** — offer readiness, belief shift, funnel, economics, ethics, formats, frame bridge, evidence map
- **Project** — `createProject`, `serializeProject`, `parseProject`, `validateProject`, `STEP_CREATORS`, `setProjectStep`, `getProjectProgress`, `validateProjectStep`
- **MCP** — `contrast-conversion/mcp` → `registerContrastConversionTools`, `resultToToolContent`, `TOOL_NAMES` (25)

## License

UNLICENSED
