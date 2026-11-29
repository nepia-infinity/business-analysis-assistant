import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "3c" as const,
  category: "business-market" as const,
  title: "3C分析（顧客・競合・自社）",
  description: "顧客・競合・自社の観点から整理します",
  label: "3C分析",
  perspectives: [
    { key: "customer", label: "Customer（顧客）" },
    { key: "competitor", label: "Competitor（競合）" },
    { key: "company", label: "Company（自社）" },
  ],
  instructions:
    "3C分析では、Customer（顧客・市場）、Competitor（競合）、Company（自社）の順に整理してください。顧客のニーズ、競合との比較、自社の能力を区別し、入力にない市場情報や競合情報を事実として補わないでください。",
} satisfies FrameworkDefinition;
