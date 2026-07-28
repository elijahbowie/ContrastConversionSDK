import type { CausalChain } from "../schemas/common.js";
import type { Issue } from "../result.js";
import { checkStringArray } from "../result.js";

export function checkCausalChain(
  path: string,
  chain: CausalChain | undefined,
  mode: "strict" | "draft",
  issues: Issue[],
): void {
  if (!chain) {
    issues.push({
      path,
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `CausalChain "${path}" is missing`,
      severity: mode === "strict" ? "error" : "warning",
    });
    return;
  }
  const len = chain.stages.length;
  if (len < 1 || len > 5) {
    issues.push({
      path: `${path}.stages`,
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `CausalChain stages length must be 1..5, got ${len}`,
      severity: mode === "strict" ? "error" : "warning",
    });
  }
  checkStringArray(`${path}.stages`, chain.stages, mode, issues);
}
