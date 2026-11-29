const SAKANA_API_URL = "https://api.sakana.ai/v1/chat/completions";
const SAKANA_MODEL = "sakana-namazu";

type Fetcher = (
  input: string | URL | Request,
  init?: RequestInit,
) => Promise<Response>;

export type SakanaClientOptions = {
  apiKey: string;
  fetcher?: Fetcher;
};

type SakanaChatCompletion = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

export type CompletionRequest = {
  messages: { role: "system" | "user"; content: string }[];
  response_format: {
    type: "json_schema";
    json_schema: {
      name: string;
      strict: boolean;
      schema: Record<string, unknown>;
    };
  };
};

export const requestCompletion = async (
  request: CompletionRequest,
  options: SakanaClientOptions,
): Promise<string> => {
  const apiKey = options.apiKey;
  if (!apiKey?.trim()) {
    throw new Error("SAKANA_AI_API_KEY is not configured");
  }
  const fetcher = options.fetcher ?? fetch;

  const response = await fetcher(SAKANA_API_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: SAKANA_MODEL,
      messages: request.messages,
      max_completion_tokens: 1600,
      temperature: 0.2,
      chat_template_kwargs: {
        thinking: false,
      },
      response_format: request.response_format,
    }),
    signal: AbortSignal.timeout(120_000),
  });

  let body: SakanaChatCompletion;
  try {
    const parsed: unknown = await response.json();
    if (
      typeof parsed !== "object" || parsed === null || Array.isArray(parsed)
    ) {
      throw new Error("Invalid response object");
    }
    body = parsed as SakanaChatCompletion;
  } catch {
    if (!response.ok) {
      throw new Error(`Sakana AI request failed: HTTP ${response.status}`);
    }
    throw new Error("Sakana AI returned an invalid response body");
  }

  if (!response.ok) {
    const detail = body.error?.message ?? `HTTP ${response.status}`;
    throw new Error(`Sakana AI request failed: ${detail}`);
  }

  const content = body.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    throw new Error("Sakana AI returned an empty response");
  }

  return content;
};
