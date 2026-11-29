import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "7s" as const,
  category: "resources-organization" as const,
  title: "マッキンゼーの7S（組織の7要素）",
  description: "戦略・組織構造・制度・人材などを整理します",
  label: "マッキンゼーの7S",
  perspectives: [
    { key: "strategy", label: "Strategy（戦略）" },
    { key: "structure", label: "Structure（組織構造）" },
    { key: "systems", label: "Systems（制度・仕組み）" },
    { key: "shared_values", label: "Shared Values（共通価値観）" },
    { key: "skills", label: "Skills（能力）" },
    { key: "staff", label: "Staff（人材）" },
    { key: "style", label: "Style（組織風土・経営スタイル）" },
  ],
  instructions:
    "マッキンゼーの7Sでは、組織をStrategy（戦略）、Structure（組織構造）、Systems（制度・仕組み）、Shared Values（共通価値観）、Skills（能力）、Staff（人材）、Style（組織風土・経営スタイル）の順に整理してください。各要素を個別に列挙するだけでなく、要素間の整合性や不一致を示してください。",
} satisfies FrameworkDefinition;
