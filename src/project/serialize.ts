import { type Result, zodToIssues } from "../result.js";
import {
  PresentationProjectSchema,
  type PresentationProject,
} from "../schemas/project.js";

export function serializeProject(
  project: PresentationProject,
): Result<string> {
  const parsed = PresentationProjectSchema.safeParse(project);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  return { ok: true, value: JSON.stringify(parsed.data, null, 2) };
}

export function parseProject(json: string): Result<PresentationProject> {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch (e) {
    return {
      ok: false,
      issues: [
        {
          path: "",
          code: "SCHEMA",
          message: e instanceof Error ? e.message : "Invalid JSON",
          severity: "error",
        },
      ],
    };
  }

  if (
    data !== null &&
    typeof data === "object" &&
    "schemaVersion" in data &&
    (data as { schemaVersion: unknown }).schemaVersion !== 1
  ) {
    return {
      ok: false,
      issues: [
        {
          path: "schemaVersion",
          code: "UNSUPPORTED_VERSION",
          message: `Unsupported schemaVersion: ${String((data as { schemaVersion: unknown }).schemaVersion)}`,
          severity: "error",
        },
      ],
    };
  }

  const parsed = PresentationProjectSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }
  return { ok: true, value: parsed.data };
}
