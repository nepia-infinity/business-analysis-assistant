import { generateBusinessAnalysis } from "./business_analysis_service.ts";

const assertEquals = (actual: unknown, expected: unknown): void => {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
};

Deno.test("generateBusinessAnalysis returns structured SWOT results", async () => {
  const expected = {
    strengths: "専門知識がある",
    weaknesses: "認知度が低い",
    opportunities: "市場が成長している",
    threats: "競合が増えている",
  };

  const actual = await generateBusinessAnalysis("swot", "新規サービス", {
    apiKey: "test-key",
    fetcher: () =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            choices: [{ message: { content: JSON.stringify(expected) } }],
          }),
          { status: 200 },
        ),
      ),
  });

  assertEquals(actual, expected);
});

Deno.test("generateBusinessAnalysis requests four DESC fields in order", async () => {
  const expected = {
    describe: "昨日の会議で、私の説明中に話が重なりました。",
    express: "説明を終えられず困りました。",
    suggest: "次回は話し終えるまで待っていただけますか。",
    consequence: "順番に話せれば、お互いの意見を正確に把握できます。",
  };
  let requestBody: Record<string, unknown> | undefined;

  const actual = await generateBusinessAnalysis("desc", "会議で話を遮られる", {
    apiKey: "test-key",
    fetcher: (_input, init) => {
      requestBody = JSON.parse(String(init?.body));
      return Promise.resolve(
        new Response(
          JSON.stringify({
            choices: [{ message: { content: JSON.stringify(expected) } }],
          }),
          { status: 200 },
        ),
      );
    },
  });

  const responseFormat = requestBody?.response_format as {
    json_schema: {
      schema: { required: string[] };
    };
  };
  assertEquals(
    responseFormat.json_schema.schema.required,
    ["describe", "express", "suggest", "consequence"],
  );
  assertEquals(actual, expected);
});

Deno.test("generateBusinessAnalysis requests five avoidance-fuel fields in order", async () => {
  const expected = {
    fear: "現状維持を続けると競合に遅れる懸念がある。",
    loss: "既存顧客や市場シェアを失う可能性がある。",
    risk: "新しい業務フローへの移行に伴う不確実性がある。",
    regret: "今判断を見送ると後から機会損失を後悔する恐れがある。",
    impatience: "手作業の非効率を今すぐ解消したいという要望がある。",
  };
  let requestBody: Record<string, unknown> | undefined;

  const actual = await generateBusinessAnalysis(
    "avoidance-fuel",
    "新システムの導入に消極的なチーム",
    {
      apiKey: "test-key",
      fetcher: (_input, init) => {
        requestBody = JSON.parse(String(init?.body));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              choices: [{ message: { content: JSON.stringify(expected) } }],
            }),
            { status: 200 },
          ),
        );
      },
    },
  );

  const responseFormat = requestBody?.response_format as {
    json_schema: {
      schema: { required: string[] };
    };
  };
  assertEquals(
    responseFormat.json_schema.schema.required,
    ["fear", "loss", "risk", "regret", "impatience"],
  );
  assertEquals(actual, expected);
});

Deno.test("generateBusinessAnalysis requests seven familiarize-idea fields in order", async () => {
  const expected = {
    decision_lead_time: "導入の2週間前に事前共有し検討時間を確保する。",
    exposure_frequency: "定例会議やチャットで定期的に背景を共有する。",
    phased_rollout: "一部チームでの試行から段階的に展開する。",
    familiarity_with_norms: "既存の業務手順と共通する部分を明示する。",
    face_of_change: "現場経験があり信頼されているリーダーから発信する。",
    audience_mirroring: "現場で使われている用語や資料形式に合わせる。",
    familiar_analogy: "日常的に使っているツールの仕組みに喩えて説明する。",
  };
  let requestBody: Record<string, unknown> | undefined;

  const actual = await generateBusinessAnalysis(
    "familiarize-idea",
    "新しい業務ツールの全社導入",
    {
      apiKey: "test-key",
      fetcher: (_input, init) => {
        requestBody = JSON.parse(String(init?.body));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              choices: [{ message: { content: JSON.stringify(expected) } }],
            }),
            { status: 200 },
          ),
        );
      },
    },
  );

  const responseFormat = requestBody?.response_format as {
    json_schema: {
      schema: { required: string[] };
    };
  };
  assertEquals(
    responseFormat.json_schema.schema.required,
    [
      "decision_lead_time",
      "exposure_frequency",
      "phased_rollout",
      "familiarity_with_norms",
      "face_of_change",
      "audience_mirroring",
      "familiar_analogy",
    ],
  );
  assertEquals(actual, expected);
});

Deno.test("generateBusinessAnalysis requests four SCQA fields in order", async () => {
  const expected = {
    situation: "主力サービスの利用者は前年比で安定して推移している。",
    complication: "直近3か月で無料トライアルからの有料転換率が低下している。",
    question: "有料転換率を回復させるにはどの施策を優先すべきか。",
    answer: "オンボーディング導線の見直しと初回活用支援の導入を優先する。",
  };
  let requestBody: Record<string, unknown> | undefined;

  const actual = await generateBusinessAnalysis(
    "scqa",
    "SaaSの有料転換率改善提案",
    {
      apiKey: "test-key",
      fetcher: (_input, init) => {
        requestBody = JSON.parse(String(init?.body));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              choices: [{ message: { content: JSON.stringify(expected) } }],
            }),
            { status: 200 },
          ),
        );
      },
    },
  );

  const responseFormat = requestBody?.response_format as {
    json_schema: {
      schema: { required: string[] };
    };
  };
  assertEquals(
    responseFormat.json_schema.schema.required,
    ["situation", "complication", "question", "answer"],
  );
  assertEquals(actual, expected);
});

Deno.test("generateBusinessAnalysis requests three SBI fields in order", async () => {
  const expected = {
    situation: "今朝の午前11時のチームミーティングで、",
    behavior: "チームに1か月の予算について話しているときに話に割って入った。",
    impact:
      "他のメンバーにも同様の進め方をしてしまうのではないかと少し心配している。",
  };
  let requestBody: Record<string, unknown> | undefined;

  const actual = await generateBusinessAnalysis(
    "sbi",
    "チームミーティングで予算説明中に話を遮られた件のフィードバック",
    {
      apiKey: "test-key",
      fetcher: (_input, init) => {
        requestBody = JSON.parse(String(init?.body));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              choices: [{ message: { content: JSON.stringify(expected) } }],
            }),
            { status: 200 },
          ),
        );
      },
    },
  );

  const responseFormat = requestBody?.response_format as {
    json_schema: {
      schema: { required: string[] };
    };
  };
  assertEquals(
    responseFormat.json_schema.schema.required,
    ["situation", "behavior", "impact"],
  );
  assertEquals(actual, expected);
});

Deno.test("generateBusinessAnalysis rejects incomplete results", async () => {
  let errorMessage = "";

  try {
    await generateBusinessAnalysis("3c", "新規サービス", {
      apiKey: "test-key",
      fetcher: () =>
        Promise.resolve(
          new Response(
            JSON.stringify({
              choices: [{
                message: { content: JSON.stringify({ customer: "顧客" }) },
              }],
            }),
            { status: 200 },
          ),
        ),
    });
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }

  assertEquals(errorMessage, "Sakana AI response is missing: competitor");
});

Deno.test("generateBusinessAnalysis reports API errors", async () => {
  let errorMessage = "";

  try {
    await generateBusinessAnalysis("vrio", "経営資源", {
      apiKey: "test-key",
      fetcher: () =>
        Promise.resolve(
          new Response(
            JSON.stringify({ error: { message: "Unauthorized" } }),
            { status: 401 },
          ),
        ),
    });
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }

  assertEquals(errorMessage, "Sakana AI request failed: Unauthorized");
});

Deno.test("generateBusinessAnalysis reports non-JSON HTTP errors", async () => {
  let errorMessage = "";
  try {
    await generateBusinessAnalysis("swot", "分析対象", {
      apiKey: "test-key",
      fetcher: () =>
        Promise.resolve(
          new Response("<html>Unavailable</html>", {
            status: 503,
          }),
        ),
    });
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }
  assertEquals(errorMessage, "Sakana AI request failed: HTTP 503");
});
