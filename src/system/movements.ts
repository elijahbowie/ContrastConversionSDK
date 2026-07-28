import { PRESENTATION_MOVEMENTS } from "../catalogs/movements.js";
import { type Result, ok } from "../result.js";

export function getPresentationMovements(): Result<
  typeof PRESENTATION_MOVEMENTS
> {
  return ok(PRESENTATION_MOVEMENTS);
}
