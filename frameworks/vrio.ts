import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "vrio" as const,
  category: "resources-organization" as const,
  title: "VRIO分析（価値・希少性・模倣困難性・組織）",
  description: "経営資源の競争優位性を評価します",
  label: "VRIO分析",
  perspectives: [
    { key: "value", label: "Value（経済的価値）" },
    { key: "rarity", label: "Rarity（希少性）" },
    { key: "imitability", label: "Imitability（模倣困難性）" },
    { key: "organization", label: "Organization（組織）" },
  ],
  instructions:
    "VRIO分析では、対象となる経営資源をValue（経済的価値）、Rarity（希少性）、Imitability（模倣困難性）、Organization（組織）の順に評価してください。各要件を満たす根拠が不足する場合は、競争優位があると断定しないでください。",
} satisfies FrameworkDefinition;
