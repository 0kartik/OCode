export type OptimizationPriority = 'time' | 'space' | 'readability';
export type UseCase = 'interview' | 'learning' | 'production';

export interface ProblemInput {
  problem: string;
  language: string;
  optimizationPriority: OptimizationPriority;
  useCase: UseCase;
}

export interface CodeSolution {
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
  code: string;
  tradeoffs: string;
}
