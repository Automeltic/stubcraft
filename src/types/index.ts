export interface ParameterInfo {
  name: string;
  type: string;
  optional: boolean;
}

export interface BranchCoverage {
  lineNumber: number;
  type: string;
  uncoveredPaths: number[];
}

export interface FunctionCoverage {
  name: string;
  lineStart: number;
  lineEnd: number;
  uncoveredLines: number[];
  hitCount: number;
}

export interface FileCoverage {
  path: string;
  functions: FunctionCoverage[];
  branches: BranchCoverage[];
  lines: Record<number, number>;
}

export interface CoverageMap {
  files: Map<string, FileCoverage>;
}

export interface TestSkeleton {
  sourceFile: string;
  functionName: string;
  parameters: ParameterInfo[];
  returnType: string;
  jsdoc: string;
  uncoveredLines: number[];
  uncoveredBranches: BranchCoverage[];
  dependencies: string[];
}

export interface LlmSuggestion {
  description: string;
  input: unknown;
  expectedOutput: unknown;
  assertionType: 'toBe' | 'toEqual' | 'toThrow' | 'toBeTypeOf' | 'toContain' | 'toBeDefined' | 'toBeUndefined' | 'toHaveLength';
}

export interface GeneratedTestFile {
  path: string;
  content: string;
  skeletons: TestSkeleton[];
}

export interface GenerationResult {
  createdFiles: string[];
  summary: {
    totalFiles: number;
    uncoveredFunctions: number;
    generatedSkeletons: number;
    skippedFunctions: number;
    errors: string[];
  };
}

export interface StubCraftConfig {
  framework: 'jest' | 'mocha';
  testDir: string;
  coverageReport: string;
  template?: string;
  templates?: {
    [key: string]: string;
  };
  llm: {
    enabled: boolean;
    apiKey?: string;
    model: string;
    maxTokens: number;
    temperature: number;
  };
  mockStrategy: 'auto' | 'manual' | 'none';
  watch: boolean;
  ciMode: boolean;
}

export interface PipelineContext {
  config: StubCraftConfig;
  coverageMap?: CoverageMap;
  skeletons?: TestSkeleton[];
  llmSuggestions?: Map<string, LlmSuggestion[]>;
  generatedFiles?: GeneratedTestFile[];
}

export interface CoverageReportData {
  files: Array<{
    path: string;
    functions: Array<{
      name: string;
      line: number;
      endLine: number;
      hitCount: number;
    }>;
    branches: Array<{
      lineNumber: number;
      type: string;
      locations: number[][];
      hitCount: number;
    }>;
    lines: Record<number, number>;
  }>;
}
