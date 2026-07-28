import { z } from "zod";
import {
  EARLIEST_BREAK_DIAGNOSTIC,
  EARLIEST_BREAK_REPAIR,
} from "../catalogs/earliest-break.js";
import { STEPS } from "../catalogs/steps.js";
import { createProject } from "../project/create.js";
import { parseProject, serializeProject } from "../project/serialize.js";
import { STEP_VALIDATORS, validateProject } from "../project/validate.js";
import { err, ok, type Result } from "../result.js";
import {
  BeliefShiftScoresSchema,
  CaseStudySchema,
  EthicalTestAnswersSchema,
  FrameToOfferBridgeSchema,
  OfferReadinessScoresSchema,
} from "../schemas/common.js";
import { PresentationProjectSchema } from "../schemas/project.js";
import { MechanismDiagnosisSchema } from "../schemas/step02.js";
import { CentralFrameThesisSchema } from "../schemas/step03.js";
import { EconomicComparisonInputSchema } from "../schemas/system.js";
import { scoreBeliefShift } from "../steps/step11.js";
import { diagnoseEarliestBreak } from "../steps/step12.js";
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
  return resultToToolContent(def.run(args));
}
