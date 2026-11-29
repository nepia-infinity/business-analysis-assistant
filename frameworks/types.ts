export type FrameworkPerspective = {
  key: string;
  label: string;
};

export type FrameworkDefinition = {
  id: string;
  category: string;
  title: string;
  description: string;
  label: string;
  perspectives: FrameworkPerspective[];
  instructions: string;
};

export type FrameworkAnalysisResults = Record<string, string>;
