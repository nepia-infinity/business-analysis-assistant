import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "scqa" as const,
  category: "communication" as const,
  title: "SCQAフレームワーク（状況・複雑化・問い・答え）",
  description: "文章や資料の導入を4ステップで構成します",
  label: "SCQAフレームワーク",
  perspectives: [
    { key: "situation", label: "Situation（状況）" },
    { key: "complication", label: "Complication（複雑化／問題）" },
    { key: "question", label: "Question（問い）" },
    { key: "answer", label: "Answer（答え）" },
  ],
  instructions:
    "SCQAフレームワークでは、入力されたテーマや内容をもとに、文章や資料・プレゼンの冒頭（導入部分）をSituation（状況）、Complication（複雑化／問題）、Question（問い）、Answer（答え）の4ステップで構成してください。Situationでは、読み手や聞き手がすでに同意・共有している前提や現状の事実を簡潔に整理してください。Complicationでは、その状況に生じた変化、課題、障害、または解決すべき問題点を明確にしてください。Questionでは、Complicationから自然に生じる「ではどうすべきか」「何が原因か」などの中心的な問いを1つに絞って設定してください。Answerでは、その問いに対する結論・提案・解決策の要点を簡潔に示してください。入力にない事実や数値・背景を断定して補わず、仮定や提案として補う場合はその旨が分かるように明示してください。",
} satisfies FrameworkDefinition;
