import { BELIEF_SHIFT_BANDS, BELIEF_SHIFT_DIMENSIONS } from "../catalogs/belief-shift.js";
import { CONFIDENCE_DEFINITIONS } from "../catalogs/confidence.js";
import {
  EARLIEST_BREAK_DIAGNOSTIC,
  EARLIEST_BREAK_REPAIR,
} from "../catalogs/earliest-break.js";
import {
  EVIDENCE_HIERARCHY_BUILDER,
  PROOF_LADDER_SYSTEM,
} from "../catalogs/evidence.js";
import {
  FORMAT_PRIORITY_RULES,
  PRESENTATION_FORMATS,
} from "../catalogs/formats.js";
import {
  FRAMEWORKS,
  JOURNEY_STAGES,
  SKELETON_SECTIONS,
  SPINE_SECTIONS,
} from "../catalogs/frameworks.js";
import { FUNNEL_FAILURES } from "../catalogs/funnel-failures.js";
import { PRESENTATION_MOVEMENTS } from "../catalogs/movements.js";
import {
  OFFER_READINESS_BANDS,
  OFFER_READINESS_CRITERIA,
} from "../catalogs/offer-readiness.js";
import { EVIDENCE_MATRIX, NINE_UNCERTAINTIES } from "../catalogs/uncertainties.js";
import { err, ok, type Result } from "../result.js";

export const CATALOG_IDS = [
  "movements",
  "uncertainties",
  "evidence_matrix",
  "formats",
  "funnel_failures",
  "offer_readiness_criteria",
  "offer_readiness_bands",
  "belief_shift_dimensions",
  "belief_shift_bands",
  "earliest_break_repair",
  "earliest_break_diagnostic",
  "evidence_hierarchy_builder",
  "proof_ladder_system",
  "frameworks",
  "confidence_definitions",
] as const;

export type CatalogId = (typeof CATALOG_IDS)[number];

export function getCatalog(id: CatalogId): Result<unknown> {
  switch (id) {
    case "movements":
      return ok(PRESENTATION_MOVEMENTS);
    case "uncertainties":
      return ok(NINE_UNCERTAINTIES);
    case "evidence_matrix":
      return ok(EVIDENCE_MATRIX);
    case "formats":
      return ok({
        formats: PRESENTATION_FORMATS,
        rules: FORMAT_PRIORITY_RULES.map((r) => ({
          n: r.n,
          primary: r.primary,
          label: r.label,
        })),
      });
    case "funnel_failures":
      return ok(FUNNEL_FAILURES);
    case "offer_readiness_criteria":
      return ok(OFFER_READINESS_CRITERIA);
    case "offer_readiness_bands":
      return ok(OFFER_READINESS_BANDS);
    case "belief_shift_dimensions":
      return ok(BELIEF_SHIFT_DIMENSIONS);
    case "belief_shift_bands":
      return ok(BELIEF_SHIFT_BANDS);
    case "earliest_break_repair":
      return ok(EARLIEST_BREAK_REPAIR);
    case "earliest_break_diagnostic":
      return ok(EARLIEST_BREAK_DIAGNOSTIC);
    case "evidence_hierarchy_builder":
      return ok(EVIDENCE_HIERARCHY_BUILDER);
    case "proof_ladder_system":
      return ok(PROOF_LADDER_SYSTEM);
    case "frameworks":
      return ok({
        frameworks: FRAMEWORKS,
        journeyStages: JOURNEY_STAGES,
        spineSections: SPINE_SECTIONS,
        skeletonSections: SKELETON_SECTIONS,
      });
    case "confidence_definitions":
      return ok(CONFIDENCE_DEFINITIONS);
    default: {
      const _exhaustive: never = id;
      return err([
        {
          path: "catalog",
          code: "SCHEMA",
          message: `Unknown catalog: ${String(_exhaustive)}`,
          severity: "error",
        },
      ]);
    }
  }
}
