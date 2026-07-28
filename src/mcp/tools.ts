import { z, ZodError } from "zod";
import {
  EARLIEST_BREAK_DIAGNOSTIC,
  EARLIEST_BREAK_REPAIR,
} from "../catalogs/earliest-break.js";
import { STEPS } from "../catalogs/steps.js";
import { STEP_CREATORS } from "../project/creators.js";
import { createProject } from "../project/create.js";
import { parseProject, serializeProject } from "../project/serialize.js";
import { STEP_VALIDATORS, validateProject } from "../project/validate.js";
import {
  getProjectProgress,
  resolveProjectKey,
  setProjectStep,
} from "../project/workflow.js";
import { err, ok, zodToIssues, type Result } from "../result.js";
import {
  BeliefShiftScoresSchema,
  CaseStudySchema,
  EthicalTestAnswersSchema,
  FrameToOfferBridgeSchema,
  OfferReadinessScoresSchema,
} from "../schemas/common.js";
import { PresentationProjectSchema } from "../schemas/project.js";
import { ToleratedRealitySchema } from "../schemas/step01.js";
import { MechanismDiagnosisSchema } from "../schemas/step02.js";
import { CentralFrameThesisSchema } from "../schemas/step03.js";
import { EconomicComparisonInputSchema } from "../schemas/system.js";
import { assertCorePresentationReady } from "../steps/step01.js";
import { scoreBeliefShift } from "../steps/step11.js";
import { diagnoseEarliestBreak } from "../steps/step12.js";
import { classifyOutcomePattern } from "../steps/step14.js";
import { scoreMechanism } from "../steps/step02.js";
import { scoreThesis } from "../steps/step03.js";
import { evaluateEconomicComparison } from "../system/economics.js";
import { lookupEvidenceMatrix } from "../system/evidence-map.js";
import { evaluateEthicalTests } from "../system/ethics.js";
import {
  buildFrameToOfferBridge,
  validateCaseStudy,
} from "../system/frame-bridge.js";
import {
  FormatSelectionInputSchema,
  selectPresentationFormat,
} from "../system/formats.js";
import { diagnoseFunnelFailure } from "../system/funnel.js";
import { scoreOfferReadiness } from "../system/offer-readiness.js";
import { CATALOG_IDS, getCatalog } from "./catalogs.js";
import {
  resultToToolContent,
  type ToolContentResult,
} from "./result-to-content.js";

export const TOOL_NAMES = [
  "list_steps",
  "get_step",
  "list_catalog",
  "score_offer_readiness",
  "score_mechanism",
  "score_thesis",
  "score_belief_shift",
  "diagnose_earliest_break",
  "diagnose_funnel_failure",
  "select_presentation_format",
  "lookup_evidence_matrix",
  "evaluate_ethical_tests",
  "evaluate_economic_comparison",
  "build_frame_to_offer_bridge",
  "validate_case_study",
  "validate_step",
  "validate_project",
  "parse_project",
  "serialize_project",
  "create_project",
  "assert_core_presentation_ready",
  "classify_outcome_pattern",
  "create_step",
  "set_project_step",
  "get_project_progress",
] as const;

export type ToolName = (typeof TOOL_NAMES)[number];

const CatalogIdEnum = z.enum(CATALOG_IDS);

const EARLIEST_BREAK_STAGE_KEYS = [
  ...EARLIEST_BREAK_REPAIR,
  ...EARLIEST_BREAK_DIAGNOSTIC.filter(
    (s) => !(EARLIEST_BREAK_REPAIR as readonly string[]).includes(s),
  ),
] as [string, ...string[]];

const StageKeyEnum = z.enum(EARLIEST_BREAK_STAGE_KEYS);
const StageHealthEnum = z.enum(["ok", "weak", "unknown"]);
const ModeSchema = z.enum(["strict", "draft"]).optional();

const ListStepsInput = z.object({});
const GetStepInput = z.object({ n: z.number().int().min(1).max(14) });
const ListCatalogInput = z.object({ catalog: CatalogIdEnum });
const DiagnoseEarliestBreakInput = z.object({
  sequence: z.enum(["repair", "diagnostic"]).optional(),
  stages: z.partialRecord(StageKeyEnum, StageHealthEnum),
});
const DiagnoseFunnelFailureInput = z.object({ id: z.string().min(1) });
const LookupEvidenceMatrixInput = z.object({ id: z.string().min(1) });
const BuildFrameToOfferBridgeInput = FrameToOfferBridgeSchema.extend({
  mode: ModeSchema,
});
const ValidateCaseStudyInput = CaseStudySchema.extend({
  mode: ModeSchema,
});
const ValidateStepInput = z.object({
  step: z.number().int().min(1).max(14),
  payload: z.unknown(),
  mode: ModeSchema,
});
const ValidateProjectInput = z.object({
  project: z.unknown(),
  mode: ModeSchema,
});
const ParseProjectInput = z.object({ json: z.string().min(1) });
const SerializeProjectInput = z.object({
  project: PresentationProjectSchema,
});
const CreateProjectInput = z.object({ name: z.string().min(1) });
const AssertCorePresentationReadyInput = ToleratedRealitySchema.extend({
  mode: z.enum(["strict", "draft"]).optional(),
});
const ClassifyOutcomePatternInput = z.object({
  implementation: z.enum(["high", "low"]),
  outcome: z.enum(["strong", "weak"]),
});
const CreateStepInput = z.object({
  step: z.number().int().min(1).max(14),
  partial: z.record(z.string(), z.unknown()).optional(),
});
const SetProjectStepInput = z.object({
  project: PresentationProjectSchema,
  step: z.number().int().min(1).max(14),
  doc: z.unknown(),
});
const GetProjectProgressInput = z.object({
  project: PresentationProjectSchema,
  mode: z.enum(["strict", "draft"]).optional(),
});

function runGetStep(args: z.infer<typeof GetStepInput>): Result<(typeof STEPS)[number]> {
  const step = STEPS.find((s) => s.n === args.n);
  if (!step) {
    return err([
      {
        path: "n",
        code: "SCHEMA",
        message: "Unknown step",
        severity: "error",
      },
    ]);
  }
  return ok(step);
}

function runValidateStep(
  args: z.infer<typeof ValidateStepInput>,
): Result<unknown> {
  const step = STEPS.find((s) => s.n === args.step);
  if (!step) {
    return err([
      {
        path: "step",
        code: "SCHEMA",
        message: "Unknown step",
        severity: "error",
      },
    ]);
  }
  const validator = STEP_VALIDATORS[step.projectKey];
  return validator(args.payload, args.mode ? { mode: args.mode } : undefined);
}

function runCreateStep(
  args: z.infer<typeof CreateStepInput>,
): Result<unknown> {
  const keyResult = resolveProjectKey(args.step);
  if (!keyResult.ok) return keyResult;
  const key = keyResult.value;
  const creator = STEP_CREATORS[key] as (
    partial?: Record<string, unknown>,
  ) => unknown;
  const doc = creator(args.partial);
  return STEP_VALIDATORS[key](doc, { mode: "draft" });
}

export type ToolDef = {
  name: ToolName;
  description: string;
  inputSchema: z.ZodType;
  run: (args: unknown) => unknown;
};

export const TOOL_DEFS: readonly ToolDef[] = [
  {
    name: "list_steps",
    description:
      "List Contrast Conversion builder steps 1–14 with ids and project keys.",
    inputSchema: ListStepsInput,
    run: () => ok(STEPS),
  },
  {
    name: "get_step",
    description: "Return metadata for one builder step by number (1–14).",
    inputSchema: GetStepInput,
    run: (args) => runGetStep(GetStepInput.parse(args)),
  },
  {
    name: "list_catalog",
    description: "Return an inlined methodology catalog by id.",
    inputSchema: ListCatalogInput,
    run: (args) => getCatalog(ListCatalogInput.parse(args).catalog),
  },
  {
    name: "score_offer_readiness",
    description:
      "Score 0–2 offer readiness criteria; return total, band, recommendation.",
    inputSchema: OfferReadinessScoresSchema,
    run: (args) =>
      scoreOfferReadiness(OfferReadinessScoresSchema.parse(args)),
  },
  {
    name: "score_mechanism",
    description: "Score mechanism diagnosis test flags (passed/total).",
    inputSchema: MechanismDiagnosisSchema,
    run: (args) => scoreMechanism(MechanismDiagnosisSchema.parse(args)),
  },
  {
    name: "score_thesis",
    description: "Score central frame thesis test flags (passed/total).",
    inputSchema: CentralFrameThesisSchema,
    run: (args) => scoreThesis(CentralFrameThesisSchema.parse(args)),
  },
  {
    name: "score_belief_shift",
    description: "Score belief-shift dimensions; return total and band.",
    inputSchema: BeliefShiftScoresSchema,
    run: (args) => scoreBeliefShift(BeliefShiftScoresSchema.parse(args)),
  },
  {
    name: "diagnose_earliest_break",
    description: "Find earliest weak stage in repair or diagnostic sequence.",
    inputSchema: DiagnoseEarliestBreakInput,
    run: (args) =>
      diagnoseEarliestBreak(DiagnoseEarliestBreakInput.parse(args)),
  },
  {
    name: "diagnose_funnel_failure",
    description: "Look up funnel failure symptom and causes by id.",
    inputSchema: DiagnoseFunnelFailureInput,
    run: (args) =>
      diagnoseFunnelFailure(DiagnoseFunnelFailureInput.parse(args).id),
  },
  {
    name: "select_presentation_format",
    description: "Select primary presentation format from priority rules.",
    inputSchema: FormatSelectionInputSchema,
    run: (args) =>
      selectPresentationFormat(FormatSelectionInputSchema.parse(args)),
  },
  {
    name: "lookup_evidence_matrix",
    description:
      "Map evidence matrix id to buyer uncertainty and useful evidence.",
    inputSchema: LookupEvidenceMatrixInput,
    run: (args) =>
      lookupEvidenceMatrix(LookupEvidenceMatrixInput.parse(args).id),
  },
  {
    name: "evaluate_ethical_tests",
    description: "Score four ethical test booleans.",
    inputSchema: EthicalTestAnswersSchema,
    run: (args) =>
      evaluateEthicalTests(EthicalTestAnswersSchema.parse(args)),
  },
  {
    name: "evaluate_economic_comparison",
    description: "Compare status-quo vs intervention cost totals.",
    inputSchema: EconomicComparisonInputSchema,
    run: (args) =>
      evaluateEconomicComparison(EconomicComparisonInputSchema.parse(args)),
  },
  {
    name: "build_frame_to_offer_bridge",
    description: "Validate frame-to-offer bridge slots (draft or strict).",
    inputSchema: BuildFrameToOfferBridgeInput,
    run: (args) => {
      const parsed = BuildFrameToOfferBridgeInput.parse(args);
      const { mode, ...slots } = parsed;
      return buildFrameToOfferBridge(
        slots,
        mode ? { mode } : undefined,
      );
    },
  },
  {
    name: "validate_case_study",
    description: "Validate a case study block (draft or strict).",
    inputSchema: ValidateCaseStudyInput,
    run: (args) => {
      const parsed = ValidateCaseStudyInput.parse(args);
      const { mode, ...doc } = parsed;
      return validateCaseStudy(doc, mode ? { mode } : undefined);
    },
  },
  {
    name: "validate_step",
    description: "Validate one step payload by step number (1–14).",
    inputSchema: ValidateStepInput,
    run: (args) => runValidateStep(ValidateStepInput.parse(args)),
  },
  {
    name: "validate_project",
    description: "Validate full PresentationProject and nested steps.",
    inputSchema: ValidateProjectInput,
    run: (args) => {
      const parsed = ValidateProjectInput.parse(args);
      return validateProject(
        parsed.project,
        parsed.mode ? { mode: parsed.mode } : undefined,
      );
    },
  },
  {
    name: "parse_project",
    description: "Parse project JSON string into PresentationProject.",
    inputSchema: ParseProjectInput,
    run: (args) => parseProject(ParseProjectInput.parse(args).json),
  },
  {
    name: "serialize_project",
    description: "Serialize PresentationProject to pretty JSON string.",
    inputSchema: SerializeProjectInput,
    run: (args) =>
      serializeProject(SerializeProjectInput.parse(args).project),
  },
  {
    name: "create_project",
    description: "Create empty PresentationProject shell with a name.",
    inputSchema: CreateProjectInput,
    run: (args) => createProject(CreateProjectInput.parse(args)),
  },
  {
    name: "assert_core_presentation_ready",
    description:
      "Gate Step 1 tolerated reality for core presentation (requires high confidence).",
    inputSchema: AssertCorePresentationReadyInput,
    run: (args) => {
      const parsed = AssertCorePresentationReadyInput.parse(args);
      const { mode, ...rest } = parsed;
      return assertCorePresentationReady(
        rest,
        mode ? { mode } : undefined,
      );
    },
  },
  {
    name: "classify_outcome_pattern",
    description:
      "Classify fulfillment outcome pattern from implementation × outcome axes.",
    inputSchema: ClassifyOutcomePatternInput,
    run: (args) =>
      classifyOutcomePattern(ClassifyOutcomePatternInput.parse(args)),
  },
  {
    name: "create_step",
    description:
      "Create a step doc via STEP_CREATORS and return full draft validation Result.",
    inputSchema: CreateStepInput,
    run: (args) => runCreateStep(CreateStepInput.parse(args)),
  },
  {
    name: "set_project_step",
    description:
      "Draft-gate and set one project step; returns updated project with warnings.",
    inputSchema: SetProjectStepInput,
    run: (args) => {
      const parsed = SetProjectStepInput.parse(args);
      return setProjectStep(parsed.project, parsed.step, parsed.doc);
    },
  },
  {
    name: "get_project_progress",
    description:
      "Report presence and validation for all 14 project steps (default draft).",
    inputSchema: GetProjectProgressInput,
    run: (args) => {
      const parsed = GetProjectProgressInput.parse(args);
      return getProjectProgress(
        parsed.project,
        parsed.mode ? { mode: parsed.mode } : undefined,
      );
    },
  },
] as const;

export function runTool(name: ToolName, args: unknown): ToolContentResult {
  const def = TOOL_DEFS.find((t) => t.name === name);
  if (!def) {
    return resultToToolContent(
      err([
        {
          path: "name",
          code: "SCHEMA",
          message: `Unknown tool: ${name}`,
          severity: "error",
        },
      ]),
    );
  }
  try {
    return resultToToolContent(def.run(args));
  } catch (e) {
    if (e instanceof ZodError) {
      return resultToToolContent(err(zodToIssues(e)));
    }
    throw e;
  }
}
