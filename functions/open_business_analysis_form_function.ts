import { DefineFunction, Schema, SlackFunction } from "deno-slack-sdk/mod.ts";
import { getEnvValue } from "../config/env.ts";
import {
  CATEGORY_ACTION_ID,
  readModalState,
  validateModalState,
  VIEW_CALLBACK_ID,
} from "../views/modal_state.ts";
import { buildBusinessAnalysisModal } from "../views/business_analysis_modal.ts";

export const OpenBusinessAnalysisFormFunctionDefinition = DefineFunction({
  callback_id: "open_business_analysis_form",
  title: "ビジネス分析フォームを開く",
  description: "中カテゴリーに応じて分析フレームワークを切り替えます",
  source_file: "functions/open_business_analysis_form_function.ts",
  input_parameters: {
    properties: {
      interactivity: {
        type: Schema.slack.types.interactivity,
      },
    },
    required: ["interactivity"],
  },
  output_parameters: {
    properties: {
      framework: {
        type: Schema.types.string,
        description: "選択された分析フレームワーク",
      },
      prompt: {
        type: Schema.types.string,
        description: "分析したい内容",
      },
      channel: {
        type: Schema.slack.types.channel_id,
        description: "分析結果の投稿先",
      },
    },
    required: ["framework", "prompt", "channel"],
  },
});

export default SlackFunction(
  OpenBusinessAnalysisFormFunctionDefinition,
  async ({ inputs, client, env }) => {
    const defaultChannel = getEnvValue(
      env,
      "BUSINESS_ANALYSIS_DEFAULT_CHANNEL_ID",
    );

    const response = await client.views.open({
      interactivity_pointer: inputs.interactivity.interactivity_pointer,
      view: buildBusinessAnalysisModal({
        channel: defaultChannel,
      }),
    });

    if (response.error) {
      return { error: `分析フォームを開けませんでした: ${response.error}` };
    }

    return { completed: false };
  },
)
  .addBlockActionsHandler(
    CATEGORY_ACTION_ID,
    async ({ action, body, client }) => {
      const category = action.selected_option?.value;
      if (!category) {
        return { error: "中カテゴリーを取得できませんでした" };
      }

      const current = readModalState(body.view);
      const response = await client.views.update({
        interactivity_pointer: body.interactivity.interactivity_pointer,
        view_id: body.view.id,
        hash: body.view.hash,
        view: buildBusinessAnalysisModal({
          category,
          channel: current.channel,
          prompt: current.prompt,
        }),
      });

      if (response.error) {
        return {
          error: `分析フォームを更新できませんでした: ${response.error}`,
        };
      }

      return { completed: false };
    },
  )
  .addViewSubmissionHandler(
    VIEW_CALLBACK_ID,
    async ({ view, body, client }) => {
      const validation = validateModalState(readModalState(view));

      if (!validation.ok) {
        return { response_action: "errors", errors: validation.errors };
      }

      const response = await client.functions.completeSuccess({
        function_execution_id: body.function_data.execution_id,
        outputs: validation.values,
      });

      if (!response.ok) {
        return {
          error: response.error ?? "分析フォームの完了処理に失敗しました",
        };
      }

      return {};
    },
  )
  .addViewClosedHandler(
    VIEW_CALLBACK_ID,
    async ({ body, client }) => {
      const response = await client.functions.completeError({
        function_execution_id: body.function_data.execution_id,
        error: "ビジネス分析の入力がキャンセルされました",
      });
      if (!response.ok) {
        console.error(
          "分析フォームのキャンセル処理に失敗しました",
          response.error,
        );
      }
    },
  );
