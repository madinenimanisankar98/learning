export type Level = "beginner" | "intermediate" | "advanced";

export const LEVELS: { id: Level; label: string; description: string }[] = [
  { id: "beginner", label: "Beginner", description: "Simple words, basic definitions, step-by-step" },
  { id: "intermediate", label: "Intermediate", description: "Detailed, practical examples, technical terms" },
  { id: "advanced", label: "Advanced", description: "In-depth, complex examples, real-world use" },
];

export type LanguageOption = {
  id: string;
  name: string;
  icon: string;
  reason: string;
};

export type LineExplanation = {
  line: number;
  code: string;
  explanation: string;
  explanationTe?: string;
};

export type DryRunRow = {
  step: string;
  variables: string;
  output: string;
};

export type Lesson = {
  understanding: string;
  understandingTe?: string;
  problemStatement: string;
  logic: string[];
  code: string;
  lineByLine: LineExplanation[];
  concepts: string[];
  sampleInput: string;
  expectedOutput: string;
  executionSteps: string[];
  dryRun: DryRunRow[];
};

export type TheoryLesson = {
  introduction: string;
  definition: string;
  basicExplanation: string;
  detailedExplanation: string;
  stepByStep: string[];
  realWorldExamples: string[];
  importantPoints: string[];
  advantages: string[];
  disadvantages: string[];
  summary: string;
  revisionPoints: string[];
  teluguSummary?: string;
  finalExplanation?: string;
};
