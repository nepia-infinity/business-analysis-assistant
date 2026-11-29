import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "4c" as const,
  category: "marketing" as const,
  title: "4C分析（顧客価値・コスト・利便性・対話）",
  description: "顧客側から提供価値を整理します",
  label: "4C分析",
  perspectives: [
    { key: "customer_value", label: "Customer Value（顧客価値）" },
    { key: "cost", label: "Cost（顧客負担）" },
    { key: "convenience", label: "Convenience（利便性）" },
    { key: "communication", label: "Communication（対話）" },
  ],
  instructions:
    "4C分析では、顧客の視点からCustomer Value（顧客価値）、Cost（顧客負担）、Convenience（利便性）、Communication（対話）を整理してください。提供者側の都合ではなく、顧客が得る価値や負担を基準に分析してください。",
} satisfies FrameworkDefinition;
