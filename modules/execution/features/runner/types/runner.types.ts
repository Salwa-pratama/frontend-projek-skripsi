export interface AstAnalysis {
  syntaxValid: boolean;
  syntaxError: {
    message: string;
    line: number;
    offset?: number;
    text?: string;
  } | null;
  nodesFound: string[];
  nodeDetails?: string[];
  requiredNodes: string[];
  missingNodes: string[];
  hasAllRequiredNodes: boolean;
  astTree: string;
  summary: string;
}

export interface RunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  timedOut?: boolean;
  ast: AstAnalysis;
  outputMatches?: boolean;
  passed: boolean;
  feedback: string;
}

export interface RunCodeInput {
  code: string;
  chapterSlug?: string;
}
