import {
  DEFAULT_CATEGORY,
  frameworkCategories,
  type FrameworkCategory,
  type FrameworkChoice,
  getFrameworkCategory,
  getFrameworkChoice,
} from "../frameworks/categories.ts";

import {
  type ModalState,
  MAX_PROMPT_LENGTH,
  VIEW_CALLBACK_ID,
  CATEGORY_BLOCK_ID,
  CATEGORY_ACTION_ID,
  FRAMEWORK_ACTION_ID,
  CHANNEL_BLOCK_ID,
  CHANNEL_ACTION_ID,
  PROMPT_BLOCK_ID,
  PROMPT_ACTION_ID,
  getFrameworkBlockId,
} from "./modal_state.ts";

const plainText = (text: string) => ({ type: "plain_text", text });

const categoryOption = (category: FrameworkCategory) => ({
  text: plainText(category.title),
  value: category.value,
  description: plainText(category.description),
});

const frameworkOption = (framework: FrameworkChoice) => ({
  text: plainText(framework.title),
  value: framework.value,
  description: plainText(framework.description),
});

/** 中カテゴリーと入力済みの値から、ビジネス分析用モーダルを構築します。 */
export const buildBusinessAnalysisModal = (state: ModalState = {}) => {
  const categoryName = state.category ?? DEFAULT_CATEGORY;
  const category = getFrameworkCategory(categoryName);
  const framework = getFrameworkChoice(categoryName, state.framework);

  return {
    type: "modal",
    callback_id: VIEW_CALLBACK_ID,
    notify_on_close: true,
    title: plainText("ビジネス分析を作成"),
    submit: plainText("分析を開始"),
    close: plainText("閉じる"),
    blocks: [
      {
        type: "input",
        block_id: CATEGORY_BLOCK_ID,
        dispatch_action: true,
        label: plainText("中カテゴリー"),
        element: {
          type: "static_select",
          action_id: CATEGORY_ACTION_ID,
          placeholder: plainText("分析の目的を選択"),
          options: frameworkCategories.map(categoryOption),
          initial_option: categoryOption(category),
        },
      },
      {
        type: "input",
        // Change the block ID with the category so Slack does not retain a
        // framework selection that is absent from the updated options.
        block_id: getFrameworkBlockId(category.value),
        label: plainText("分析フレームワーク"),
        element: {
          type: "static_select",
          action_id: FRAMEWORK_ACTION_ID,
          placeholder: plainText("フレームワークを選択"),
          options: category.frameworks.map(frameworkOption),
          initial_option: frameworkOption(framework),
        },
      },
      {
        type: "input",
        block_id: CHANNEL_BLOCK_ID,
        label: plainText("結果の投稿先"),
        element: {
          type: "channels_select",
          action_id: CHANNEL_ACTION_ID,
          placeholder: plainText("投稿先を選択"),
          ...(state.channel ? { initial_channel: state.channel } : {}),
        },
      },
      {
        type: "input",
        block_id: PROMPT_BLOCK_ID,
        label: plainText("分析したい内容"),
        element: {
          type: "plain_text_input",
          action_id: PROMPT_ACTION_ID,
          multiline: true,
          max_length: MAX_PROMPT_LENGTH,
          placeholder: plainText("商品・事業・アイデアなどを入力"),
          ...(state.prompt ? { initial_value: state.prompt } : {}),
        },
      },
    ],
  };
};
