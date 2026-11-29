import type { FrameworkAnalysisResults } from "../frameworks/types.ts";

export const parseAnalysisResults = (
  content: string,
  expectedKeys: string[],
): FrameworkAnalysisResults => {
  let parsed: unknown;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("Sakana AI returned invalid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("Sakana AI returned an invalid analysis result");
  }

  const record = parsed as Record<string, unknown>;
  const results: FrameworkAnalysisResults = {};

  for (const key of expectedKeys) {
    const value = record[key];
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(`Sakana AI response is missing: ${key}`);
    }
    results[key] = value.trim();
  }

  return results;
};

