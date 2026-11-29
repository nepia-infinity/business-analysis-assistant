import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "pest" as const,
  category: "business-market" as const,
  title: "PEST分析（政治・経済・社会・技術）",
  description: "事業を取り巻く外部環境を整理します",
  label: "PEST分析",
  perspectives: [
    { key: "politics", label: "Politics（政治・法制度）" },
    { key: "economy", label: "Economy（経済）" },
    { key: "society", label: "Society（社会）" },
    { key: "technology", label: "Technology（技術）" },
  ],
  instructions:
    "PEST分析では、分析対象を取り巻く外部環境をPolitics（政治・法制度）、Economy（経済）、Society（社会）、Technology（技術）の順に整理してください。入力にない動向を事実として補わず、影響の方向性が不明な場合は確認すべき情報を明示してください。",
} satisfies FrameworkDefinition;
