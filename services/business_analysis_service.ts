import {
  type FrameworkAnalysisResults,
  getFrameworkDefinition,
} from "../frameworks/index.ts";
import { getFrameworkSystemPrompt } from "../frameworks/system_prompt.ts";
import {
  requestCompletion,
  type SakanaClientOptions,
} from "../clients/sakana_ai_client.ts";
import { parseAnalysisResults } from "./analysis_result_validator.ts";

/**
 * Sakana Namazuに分析を依頼し、フレームワークの各観点をキーとする結果を返します。
 */
export const generateBusinessAnalysis = async (
  frameworkName: string,
  userPrompt: string,
  options: SakanaClientOptions,
): Promise<FrameworkAnalysisResults> => {
  const framework = getFrameworkDefinition(frameworkName);
  const properties = Object.fromEntries(
    framework.perspectives.map(({ key, label }) => [
      key,
      {
        type: "string",
        description: `${label}の分析結果。簡潔な日本語で記述する`,
      },
    ]),
  );
  const required = framework.perspectives.map(({ key }) => key);
  const content = await requestCompletion(
    {
      messages: [
        {
          role: "system",
          content: getFrameworkSystemPrompt(frameworkName),
        },
        {
          role: "user",
          content:
            `${framework.label}を実施してください。\n\n分析対象:\n${userPrompt.trim()}`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: `${frameworkName}_analysis`,
          strict: true,
          schema: {
            type: "object",
            properties,
            required,
            additionalProperties: false,
          },
        },
      },
    },
    options,
  );
  return parseAnalysisResults(content, required);
};
