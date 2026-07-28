import { STEPS } from "../catalogs/steps.js";
import {
  err,
  ok,
  type Result,
  type ValidateOptions,
  zodToIssues,
} from "../result.js";
import {
  PresentationProjectSchema,
  type PresentationProject,
} from "../schemas/project.js";
import { STEP_VALIDATORS } from "./validate.js";

export type ProjectStepKey = keyof PresentationProject["steps"];

export type Progress = {
  steps: Array<{
    n: number;
    id: string;
    projectKey: ProjectStepKey;
    present: boolean;
    validation: Result<unknown> | null;
  }>;
  presentCount: number;
  total: 14;
};

export function resolveProjectKey(
  step: number | ProjectStepKey,
): Result<ProjectStepKey> {
  if (typeof step === "number") {
    const found = STEPS.find((s) => s.n === step);
    if (!found) {
      return err([
        {
          path: "step",
          code: "SCHEMA",
          message: "Unknown step",
          severity: "error",
        },
      ]);
    }
    return ok(found.projectKey);
  }

  if (!(step in STEP_VALIDATORS)) {
    return err([
      {
        path: "step",
        code: "SCHEMA",
        message: "Unknown step",
        severity: "error",
      },
    ]);
  }
  return ok(step);
}

export function setProjectStep(
  project: unknown,
  step: number | ProjectStepKey,
  doc: unknown,
): Result<PresentationProject> {
  const parsed = PresentationProjectSchema.safeParse(project);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }

  const keyResult = resolveProjectKey(step);
  if (!keyResult.ok) return keyResult;

  const key = keyResult.value;
  const draft = STEP_VALIDATORS[key](doc, { mode: "draft" });
  if (!draft.ok) return err(draft.issues);

  const now = new Date().toISOString();
  const next: PresentationProject = {
    ...parsed.data,
    meta: {
      ...parsed.data.meta,
      updatedAt: now,
    },
    steps: {
      ...parsed.data.steps,
      [key]: draft.value,
    },
  };
  return ok(next, draft.warnings);
}

export function getProjectProgress(
  project: unknown,
  opts?: ValidateOptions,
): Result<Progress> {
  const parsed = PresentationProjectSchema.safeParse(project);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }

  const mode = opts?.mode ?? "draft";
  const validateOpts: ValidateOptions = { mode };
  const steps = STEPS.map((meta) => {
    const doc = parsed.data.steps[meta.projectKey];
    const present = doc !== undefined;
    return {
      n: meta.n,
      id: meta.id,
      projectKey: meta.projectKey,
      present,
      validation: present
        ? STEP_VALIDATORS[meta.projectKey](doc, validateOpts)
        : null,
    };
  });

  return ok({
    steps,
    presentCount: steps.filter((s) => s.present).length,
    total: 14,
  });
}

export function validateProjectStep(
  project: unknown,
  step: number | ProjectStepKey,
  opts?: ValidateOptions,
): Result<unknown> {
  const parsed = PresentationProjectSchema.safeParse(project);
  if (!parsed.success) {
    return { ok: false, issues: zodToIssues(parsed.error) };
  }

  const keyResult = resolveProjectKey(step);
  if (!keyResult.ok) return keyResult;

  const key = keyResult.value;
  const doc = parsed.data.steps[key];
  if (doc === undefined) {
    return err([
      {
        path: `steps.${String(key)}`,
        code: "SCHEMA",
        message: "Step not present",
        severity: "error",
      },
    ]);
  }
  return STEP_VALIDATORS[key](doc, opts);
}
