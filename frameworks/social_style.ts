import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "social-style" as const,
  category: "communication" as const,
  title: "ソーシャルスタイル分析（行動傾向・接し方）",
  description: "観察できる行動から効果的な接し方を整理します",
  label: "ソーシャルスタイル分析",
  perspectives: [
    { key: "observed_behavior", label: "観察できる行動" },
    { key: "assertiveness", label: "自己主張度" },
    { key: "responsiveness", label: "感情表現度" },
    { key: "estimated_style", label: "推定スタイル" },
    { key: "communication_tips", label: "効果的な接し方" },
    { key: "cautions", label: "判断上の注意" },
  ],
  instructions:
    "ソーシャルスタイル分析では、入力に記載された観察可能な言動を根拠に、自己主張度と感情表現度を推定してください。自己主張度・感情表現度がともに高い場合はエクスプレッシブ、自己主張度が高く感情表現度が低い場合はドライバー、自己主張度が低く感情表現度が高い場合はエミアブル、ともに低い場合はアナリティカルとして整理します。性格や医学的特性を診断せず、推定の不確実性と別の解釈の可能性を明示してください。",
} satisfies FrameworkDefinition;
