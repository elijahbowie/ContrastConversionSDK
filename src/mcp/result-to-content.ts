import type { Result } from "../result.js";

export type ToolContentResult = {
  content: [{ type: "text"; text: string }];
  isError?: boolean;
};

function isResult(value: unknown): value is Result<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "ok" in value &&
    typeof (value as { ok: unknown }).ok === "boolean"
  );
}

/**
 * Map SDK `Result` (or `createProject` non-Result) to MCP tool content.
 * Failures set `isError: true`. Successes (including `value: null`) omit it.
 */
export function resultToToolContent<T>(
  result: Result<T> | T,
): ToolContentResult {
  const normalized: Result<T> = isResult(result)
    ? (result as Result<T>)
    : { ok: true, value: result as T };

  if (!normalized.ok) {
    return {
      content: [{ type: "text", text: JSON.stringify(normalized) }],
      isError: true,
    };
  }

  return {
    content: [{ type: "text", text: JSON.stringify(normalized) }],
  };
}
