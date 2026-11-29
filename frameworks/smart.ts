import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "smart" as const,
  category: "goal-setting" as const,
  title: "SMARTフレームワーク（具体性・測定・達成可能性・関連性・期限）",
  description: "目標を5つの観点から具体化します",
  label: "SMARTフレームワーク",
  perspectives: [
    { key: "specific", label: "Specific（具体的に）" },
    { key: "measurable", label: "Measurable（測定可能に）" },
    { key: "achievable", label: "Achievable（達成可能か）" },
    { key: "relevant", label: "Relevant（関連性）" },
    { key: "time_bound", label: "Time-bound（期限）" },
  ],
  instructions:
    "SMARTフレームワークでは、入力された目標をSpecific（具体的に）、Measurable（測定可能に）、Achievable（達成可能か）、Relevant（関連性）、Time-bound（期限）の順に整理してください。入力が曖昧な場合でも、情報不足を理由に回答を止めたり、因果関係が不明とだけ回答したりしないでください。一般的な業務場面を想定して妥当な仮定を置き、まずは具体的なSMART目標のたたき台を提案してください。仮定した内容は事実として断定せず、暫定的な提案であることが分かるように示してください。Specificでは、何を、なぜ、どのように達成するのかを具体化してください。Measurableでは、人数、件数、割合、期間、評価基準など、達成度を確認できる指標を提案してください。Achievableでは、必要な人員、予算、期間などを踏まえて実現可能性を検討してください。Relevantでは、業務目標との関連性と、達成する意味を明確にしてください。Time-boundでは、現実的な期限や中間目標を提案してください。数値や期限が入力されていない場合は、一般的な例を仮置きして提案してください。複数の解釈が考えられる場合は、最も一般的な解釈に基づく案を提示し、必要に応じて別案も示してください。",
} satisfies FrameworkDefinition;
