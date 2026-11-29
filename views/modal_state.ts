import { frameworkCategories } from "../frameworks/categories.ts";

export const MAX_PROMPT_LENGTH = 500;

export const VIEW_CALLBACK_ID = "business_analysis_form";
export const CATEGORY_BLOCK_ID = "category_block";
export const CATEGORY_ACTION_ID = "category_select";
export const FRAMEWORK_BLOCK_ID = "framework_block";
export const FRAMEWORK_ACTION_ID = "framework_select";
export const CHANNEL_BLOCK_ID = "channel_block";
export const CHANNEL_ACTION_ID = "channel_select";
export const PROMPT_BLOCK_ID = "prompt_block";
export const PROMPT_ACTION_ID = "prompt_input";

export const getFrameworkBlockId = (category: string) =>
  `${FRAMEWORK_BLOCK_ID}_${category}`;

export type ModalState = {
  category?: string;
  framework?: string;
  channel?: string;
  prompt?: string;
};

export type ValidatedModalSubmission = {
  framework: string;
  channel: string;
  prompt: string;
};

export type ModalValidationResult =
  | { ok: true; values: ValidatedModalSubmission }
  | { ok: false; errors: Record<string, string> };

type ViewState = {
  state?: {
    values?: Record<
      string,
      Record<string, {
        value?: string;
        selected_channel?: string;
        selected_option?: { value?: string };
      }>
    >;
  };
};

const getStateValue = (
  view: ViewState,
  blockId: string,
  actionId: string,
) => view.state?.values?.[blockId]?.[actionId];

export const readModalState = (view: ViewState): ModalState => {
  const category = getStateValue(view, CATEGORY_BLOCK_ID, CATEGORY_ACTION_ID)
    ?.selected_option?.value;
  const framework = category
    ? getStateValue(
      view,
      getFrameworkBlockId(category),
      FRAMEWORK_ACTION_ID,
    )?.selected_option?.value
    : undefined;

  return {
    category,
    framework,
    channel: getStateValue(view, CHANNEL_BLOCK_ID, CHANNEL_ACTION_ID)
      ?.selected_channel,
    prompt: getStateValue(view, PROMPT_BLOCK_ID, PROMPT_ACTION_ID)?.value,
  };
};

/**
 * モーダル送信時の入力値を検証し、有効な出力値またはブロック単位のエラーを返します。
 */
export const validateModalState = (
  state: ModalState,
): ModalValidationResult => {
  const errors: Record<string, string> = {};
  const trimmedPrompt = state.prompt?.trim();

  const category = frameworkCategories.find(({ value }) =>
    value === state.category
  );
  if (!category) {
    errors[CATEGORY_BLOCK_ID] = "有効なカテゴリーを選択してください";
  }
  if (!state.framework) {
    errors[getFrameworkBlockId(state.category ?? "unknown")] =
      "分析フレームワークを選択してください";
  } else if (
    category &&
    !category.frameworks.some(({ value }) => value === state.framework)
  ) {
    errors[getFrameworkBlockId(category.value)] =
      "カテゴリーに対応するフレームワークを選択してください";
  }
  if (!state.channel) {
    errors[CHANNEL_BLOCK_ID] = "投稿先を選択してください";
  }
  if (!trimmedPrompt) {
    errors[PROMPT_BLOCK_ID] = "分析したい内容を入力してください";
  } else if (trimmedPrompt.length > MAX_PROMPT_LENGTH) {
    errors[PROMPT_BLOCK_ID] =
      `分析対象は${MAX_PROMPT_LENGTH}文字以内で入力してください`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    values: {
      framework: state.framework!,
      channel: state.channel!,
      prompt: trimmedPrompt!,
    },
  };
};
