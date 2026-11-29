import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "4p" as const,
  category: "marketing" as const,
  title: "4P分析（製品・価格・流通・販促）",
  description: "提供者側のマーケティング施策を整理します",
  label: "4P分析",
  perspectives: [
    { key: "product", label: "Product（製品）" },
    { key: "price", label: "Price（価格）" },
    { key: "place", label: "Place（流通）" },
    { key: "promotion", label: "Promotion（販促）" },
  ],
  instructions:
    "4P分析では、提供者の視点からProduct（製品・サービス）、Price（価格）、Place（流通・提供経路）、Promotion（販促）を整理してください。各施策の整合性を意識し、入力にない施策は提案または仮説であることを明示してください。",
} satisfies FrameworkDefinition;
