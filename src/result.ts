import type { ZodError } from "zod";

export type ConfidenceLevel = "low" | "medium" | "high";

export type IssueCode =
  | "SCHEMA"
  | "CHECK_FAILED"
  | "GATE_BLOCKED"
  | "INCOMPLETE"
  | "UNSUPPORTED_VERSION";

export type Issue = {
  path: string;
  code: IssueCode;
  message: string;
  severity: "error" | "warning";
};

export type Result<T> =
  | { ok: true; value: T; warnings?: Issue[] }
  | { ok: false; issues: Issue[] };

export type ValidateOptions = { mode?: "strict" | "draft" };

export function ok<T>(value: T, warnings?: Issue[]): Result<T> {
  if (warnings && warnings.length > 0) {
    return { ok: true, value, warnings };
  }
  return { ok: true, value };
}

export function err<T = never>(issues: Issue[]): Result<T> {
  return { ok: false, issues };
}

export function zodToIssues(error: ZodError): Issue[] {
  return error.issues.map((issue) => ({
    path: issue.path.map(String).join("."),
    code: "SCHEMA" as const,
    message: issue.message,
    severity: "error" as const,
  }));
}

export function finalizeResult<T>(
  value: T,
  issues: Issue[],
): Result<T> {
  const errors = issues.filter((i) => i.severity === "error");
  const warnings = issues.filter((i) => i.severity === "warning");
  if (errors.length > 0) {
    return err([...errors, ...warnings]);
  }
  return ok(value, warnings.length > 0 ? warnings : undefined);
}

export function getMode(opts?: ValidateOptions): "strict" | "draft" {
  return opts?.mode ?? "strict";
}

export function trimString(value: string): string {
  return value.trim();
}

export function wordCount(value: string): number {
  return trimString(value).split(/\s+/).filter(Boolean).length;
}

export function isEmptyString(value: string | undefined | null): boolean {
  if (value === undefined || value === null) return true;
  return trimString(value) === "";
}

export function checkStringField(
  path: string,
  value: string | undefined | null,
  mode: "strict" | "draft",
  issues: Issue[],
): void {
  if (isEmptyString(value)) {
    issues.push({
      path,
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `Required field "${path}" is empty`,
      severity: mode === "strict" ? "error" : "warning",
    });
  }
}

export function checkBooleanFlag(
  path: string,
  value: boolean | undefined,
  mode: "strict" | "draft",
  issues: Issue[],
): void {
  if (value === undefined) {
    issues.push({
      path,
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `Checklist flag "${path}" is unset`,
      severity: mode === "strict" ? "error" : "warning",
    });
    return;
  }
  if (value === false) {
    issues.push({
      path,
      code: "CHECK_FAILED",
      message: `Checklist flag "${path}" failed`,
      severity: mode === "strict" ? "error" : "warning",
    });
  }
}

export function checkStringArray(
  path: string,
  value: string[] | undefined,
  mode: "strict" | "draft",
  issues: Issue[],
  opts?: { min?: number; exact?: number },
): void {
  if (value === undefined) {
    if (opts?.min !== undefined || opts?.exact !== undefined) {
      issues.push({
        path,
        code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
        message: `Required array "${path}" is missing`,
        severity: mode === "strict" ? "error" : "warning",
      });
    }
    return;
  }
  if (opts?.exact !== undefined && value.length !== opts.exact) {
    issues.push({
      path,
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `Array "${path}" must have length ${opts.exact}, got ${value.length}`,
      severity: mode === "strict" ? "error" : "warning",
    });
  } else if (opts?.min !== undefined && value.length < opts.min) {
    issues.push({
      path,
      code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
      message: `Array "${path}" must have at least ${opts.min} items, got ${value.length}`,
      severity: mode === "strict" ? "error" : "warning",
    });
  }
  value.forEach((item, i) => {
    if (isEmptyString(item)) {
      issues.push({
        path: `${path}[${i}]`,
        code: mode === "strict" ? "CHECK_FAILED" : "INCOMPLETE",
        message: `Array element "${path}[${i}]" is empty`,
        severity: mode === "strict" ? "error" : "warning",
      });
    }
  });
}

export function checkWordCountWarning(
  path: string,
  value: string,
  issues: Issue[],
  min = 5,
  max = 12,
): void {
  if (isEmptyString(value)) return;
  const count = wordCount(value);
  if (count < min || count > max) {
    issues.push({
      path,
      code: "CHECK_FAILED",
      message: `Word count for "${path}" is ${count}; expected ${min}–${max}`,
      severity: "warning",
    });
  }
}

export function deepMergeCreate<T extends Record<string, unknown>>(
  defaults: T,
  partial?: Partial<T>,
): T {
  if (!partial) return structuredClone(defaults);
  const result = structuredClone(defaults) as Record<string, unknown>;
  for (const [key, value] of Object.entries(partial)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      result[key] = structuredClone(value);
    } else if (
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(result[key]) &&
      typeof result[key] === "object" &&
      result[key] !== null
    ) {
      result[key] = deepMergeCreate(
        result[key] as Record<string, unknown>,
        value as Record<string, unknown>,
      );
    } else {
      result[key] = structuredClone(value);
    }
  }
  return result as T;
}
