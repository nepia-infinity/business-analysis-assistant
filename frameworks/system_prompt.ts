import { getFrameworkDefinition } from "./index.ts";

const BASE_SYSTEM_PROMPT =
  "あなたは慎重なビジネスアナリストです。入力された情報だけを根拠に分析し、事実と推測を区別してください。情報が不足している観点では、不足している情報と確認すべき事項を明示してください。各観点は日本語で200文字以内を目安に簡潔に記述してください。";

export const getFrameworkSystemPrompt = (framework: string): string =>
  `${BASE_SYSTEM_PROMPT}\n\n${getFrameworkDefinition(framework).instructions}`;
