import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "swot" as const,
  category: "business-market" as const,
  title: "SWOT分析（強み・弱み・機会・脅威）",
  description: "内部要因と外部要因を整理します",
  label: "SWOT分析",
  perspectives: [
    { key: "strengths", label: "Strengths（強み）" },
    { key: "weaknesses", label: "Weaknesses（弱み）" },
    { key: "opportunities", label: "Opportunities（機会）" },
    { key: "threats", label: "Threats（脅威）" },
  ],
  instructions:
    "SWOT分析では、分析対象の内部要因をStrengths（強み）とWeaknesses（弱み）、外部環境の要因をOpportunities（機会）とThreats（脅威）に分類してください。分類の根拠を示し、同じ内容を複数の観点へ安易に重複させないでください。",
} satisfies FrameworkDefinition;
