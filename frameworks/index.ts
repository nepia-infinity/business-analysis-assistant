import framework_swot from "./swot.ts";
import framework_3c from "./3c.ts";
import framework_pest from "./pest.ts";
import framework_4p from "./4p.ts";
import framework_4c from "./4c.ts";
import framework_vrio from "./vrio.ts";
import framework_7s from "./7s.ts";
import framework_smart from "./smart.ts";
import framework_desc from "./desc.ts";
import framework_social_style from "./social_style.ts";
import framework_avoidance_fuel from "./avoidance_fuel.ts";
import framework_familiarize_idea from "./familiarize_idea.ts";
import framework_scqa from "./scqa.ts";
import framework_sbi from "./sbi.ts";
export type {
  FrameworkAnalysisResults,
  FrameworkDefinition,
  FrameworkPerspective,
} from "./types.ts";

export const frameworks = [
  framework_swot,
  framework_3c,
  framework_pest,
  framework_4p,
  framework_4c,
  framework_vrio,
  framework_7s,
  framework_smart,
  framework_desc,
  framework_social_style,
  framework_avoidance_fuel,
  framework_familiarize_idea,
  framework_scqa,
  framework_sbi,
] as const;

export type FrameworkName = (typeof frameworks)[number]["id"];
export const FRAMEWORK_NAMES = frameworks.map(({ id }) => id);
export const frameworkDefinitions = Object.fromEntries(
  frameworks.map((definition) => [definition.id, definition]),
) as Record<FrameworkName, (typeof frameworks)[number]>;

export const isFrameworkName = (value: string): value is FrameworkName =>
  FRAMEWORK_NAMES.some((id) => id === value);

export const getFrameworkDefinition = (framework: string) => {
  if (!isFrameworkName(framework)) {
    throw new Error(`Unsupported framework: ${framework}`);
  }
  return frameworkDefinitions[framework];
};
