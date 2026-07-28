import type { PresentationProject } from "../schemas/project.js";

export function createProject(input: { name: string }): PresentationProject {
  const now = new Date().toISOString();
  return {
    schemaVersion: 1,
    meta: {
      name: input.name,
      createdAt: now,
      updatedAt: now,
    },
    steps: {},
  };
}
