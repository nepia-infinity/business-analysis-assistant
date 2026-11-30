import { frameworkDefinitions } from "./index.ts";
import { getFrameworkSystemPrompt } from "./system_prompt.ts";

const assertIncludes = (actual: string, expected: string): void => {
  if (!actual.includes(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(actual)} to include ${expected}`,
    );
  }
};

Deno.test("getFrameworkSystemPrompt returns a framework-specific prompt", () => {
  const prompt = getFrameworkSystemPrompt("swot");

  assertIncludes(prompt, "慎重なビジネスアナリスト");
  assertIncludes(prompt, "内部要因");
  assertIncludes(prompt, "外部環境の要因");
});

Deno.test("DESC prompt asks for feelings, an alternative, and its consequence", () => {
  const prompt = getFrameworkSystemPrompt("desc");

  assertIncludes(prompt, "今抱えている気持ちとその理由");
  assertIncludes(prompt, "代わりの具体的な提案");
  assertIncludes(prompt, "提案を実行するとどうなるか");
});

Deno.test("avoidance-fuel prompt covers risks of inaction and all five perspectives", () => {
  const prompt = getFrameworkSystemPrompt("avoidance-fuel");

  assertIncludes(prompt, "何もしないことによるリスクやコスト");
  assertIncludes(prompt, "Fear（恐怖心）");
  assertIncludes(prompt, "Loss（喪失感）");
  assertIncludes(prompt, "Risk（リスク）");
  assertIncludes(prompt, "Regret（後悔）");
  assertIncludes(prompt, "Impatience（苛立ち）");
});

Deno.test("familiarize-idea prompt covers all seven perspectives", () => {
  const prompt = getFrameworkSystemPrompt("familiarize-idea");

  assertIncludes(prompt, "意思決定までの時間");
  assertIncludes(prompt, "想起・接触の頻度");
  assertIncludes(prompt, "変化プロセスの段階化");
  assertIncludes(prompt, "既存・典型との一致");
  assertIncludes(prompt, "変化の顔（発信者）");
  assertIncludes(prompt, "見た目・雰囲気の調和");
  assertIncludes(prompt, "身近な喩えの活用");
});

Deno.test("scqa prompt covers all four steps", () => {
  const prompt = getFrameworkSystemPrompt("scqa");

  assertIncludes(prompt, "Situation（状況）");
  assertIncludes(prompt, "Complication（複雑化／問題）");
  assertIncludes(prompt, "Question（問い）");
  assertIncludes(prompt, "Answer（答え）");
});

Deno.test("sbi prompt covers situation, behavior, and impact", () => {
  const prompt = getFrameworkSystemPrompt("sbi");

  assertIncludes(prompt, "Situation（状況）");
  assertIncludes(prompt, "Behavior（行動）");
  assertIncludes(prompt, "Impact（影響）");
  assertIncludes(prompt, "事実ベース");
});

Deno.test("all frameworks have a system prompt", () => {
  for (const [key, framework] of Object.entries(frameworkDefinitions)) {
    const prompt = getFrameworkSystemPrompt(key);

    assertIncludes(prompt, framework.label);
  }
});

Deno.test("getFrameworkSystemPrompt rejects an unsupported framework", () => {
  let errorMessage = "";

  try {
    getFrameworkSystemPrompt("unknown");
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }

  if (errorMessage !== "Unsupported framework: unknown") {
    throw new Error(`Unexpected error: ${errorMessage}`);
  }
});
