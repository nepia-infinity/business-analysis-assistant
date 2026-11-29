import type { FrameworkDefinition } from "./types.ts";

export default {
  id: "avoidance-fuel" as const,
  category: "behavior-change" as const,
  title: "回避性燃料（恐怖心・喪失感・リスク・後悔・苛立ち）",
  description: "何もしないことのリスクやコストから変化を促す観点を整理します",
  label: "回避性燃料",
  perspectives: [
    { key: "fear", label: "Fear（恐怖心）" },
    { key: "loss", label: "Loss（喪失感）" },
    { key: "risk", label: "Risk（リスク）" },
    { key: "regret", label: "Regret（後悔）" },
    { key: "impatience", label: "Impatience（苛立ち）" },
  ],
  instructions:
    "回避性燃料では、何もしないことによるリスクやコストを強調して変化を促すために、入力された状況や対象をFear（恐怖心）、Loss（喪失感）、Risk（リスク）、Regret（後悔）、Impatience（苛立ち）の順に整理してください。Fearでは、何もしないことや間違った選択をすることに対する恐怖から来る心配や懸念を整理してください。Lossでは、自分の所有権や既得権益などが奪われた時に感じる苦痛を整理してください。Riskでは、新しいことに挑戦したら何が起きるか分からないという認識や不確実性への懸念を整理してください。Regretでは、決断を誤ったときに抱くと予想される後悔の気持ちを整理してください。Impatienceでは、現状の遅さや停滞に対して今すぐ変わって欲しいという強い願望を整理してください。入力にない心理や損失を事実として断定せず、仮説や想定される懸念である場合はその旨を明示し、過度な脅しにならないよう客観的に記述してください。",
} satisfies FrameworkDefinition;
