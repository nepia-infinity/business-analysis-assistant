import { type FrameworkName, frameworks } from "./index.ts";

export const CATEGORY_NAMES = [
  "business-market",
  "marketing",
  "resources-organization",
  "goal-setting",
  "communication",
  "behavior-change",
] as const;

export type CategoryName = (typeof CATEGORY_NAMES)[number];

export type FrameworkChoice = {
  value: FrameworkName;
  title: string;
  description: string;
};

export type FrameworkCategory = {
  value: CategoryName;
  title: string;
  description: string;
  frameworks: FrameworkChoice[];
};

export const frameworkCategories: FrameworkCategory[] = [
  {
    value: "business-market",
    title: "事業・市場分析",
    description: "事業、市場、外部環境を整理します",
    frameworks: frameworks.filter(({ category }) =>
      category === "business-market"
    )
      .map(({ id, title, description }) => ({ value: id, title, description })),
  },
  {
    value: "marketing",
    title: "マーケティング分析",
    description: "提供価値やマーケティング施策を整理します",
    frameworks: frameworks.filter(({ category }) => category === "marketing")
      .map(({ id, title, description }) => ({ value: id, title, description })),
  },
  {
    value: "resources-organization",
    title: "経営資源・組織分析",
    description: "競争優位や組織の状態を整理します",
    frameworks: frameworks.filter(({ category }) =>
      category === "resources-organization"
    )
      .map(({ id, title, description }) => ({ value: id, title, description })),
  },
  {
    value: "goal-setting",
    title: "目標設定・実行",
    description: "目標を具体化し、達成条件と期限を整理します",
    frameworks: frameworks.filter(({ category }) => category === "goal-setting")
      .map(({ id, title, description }) => ({ value: id, title, description })),
  },
  {
    value: "communication",
    title: "コミュニケーション分析",
    description: "対人行動と効果的な接し方を整理します",
    frameworks: frameworks.filter(({ category }) =>
      category === "communication"
    )
      .map(({ id, title, description }) => ({ value: id, title, description })),
  },
  {
    value: "behavior-change",
    title: "行動変容・変化推進",
    description: "変化を促すための動機づけや働きかけを整理します",
    frameworks: frameworks.filter(({ category }) =>
      category === "behavior-change"
    )
      .map(({ id, title, description }) => ({ value: id, title, description })),
  },
];

export const DEFAULT_CATEGORY: CategoryName = frameworkCategories[0].value;

export const getFrameworkCategory = (
  categoryName: string,
): FrameworkCategory => {
  const category = frameworkCategories.find(({ value }) =>
    value === categoryName
  );

  if (!category) {
    throw new Error(`Unsupported framework category: ${categoryName}`);
  }

  return category;
};

export const getFrameworkChoice = (
  categoryName: string,
  frameworkName?: string,
): FrameworkChoice => {
  const category = getFrameworkCategory(categoryName);
  const selected = category.frameworks.find(({ value }) =>
    value === frameworkName
  );

  return selected ?? category.frameworks[0];
};
