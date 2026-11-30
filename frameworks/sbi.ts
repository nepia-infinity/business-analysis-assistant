import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "sbi" as const,
  category: "communication" as const,
  title: "SBIモデル（状況・行動・影響）",
  description: "フィードバックを状況・行動・影響の3段階で整理します",
  label: "SBIモデル",
  perspectives: [
    { key: "situation", label: "Situation（状況）" },
    { key: "behavior", label: "Behavior（行動）" },
    { key: "impact", label: "Impact（影響）" },
  ],
  instructions:
    "SBIモデルでは、入力された場面について部下や上司など相手に伝えるフィードバックを、Situation（状況）、Behavior（行動）、Impact（影響）の3段階で整理してください。Situationでは、相手が行動を起こした日時・時間・場所・何の機会かなどの「状況」を具体的に特定してください。「こないだ」「先週」などの曖昧な表現は避け、入力にない日時や場所は事実として作らず、不足している場合は仮の表現と分かるように示してください。Behaviorでは、実際に観察した「行動」を事実ベースで具体的に記述してください。主観（意見・評価・判断や意図の決めつけ）を入れず、周囲の人からも同様に観察できる言動にフォーカスしてください。Impactでは、その行動がもたらした結果や、自分がどう思ったか・どう感じたかという「影響」を伝えてください。プラスの影響であれば「感銘を受けた」「誇りに思う」などで良い影響を強調し、マイナスの影響であれば非難を避けて「問題と思っている」「少し心配している」など受け入れやすい言い回しを用い、状況と行動を踏まえた双方向の会話につながる表現にしてください。",
} satisfies FrameworkDefinition;
