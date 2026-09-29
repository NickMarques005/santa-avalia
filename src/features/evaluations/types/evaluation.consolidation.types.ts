import { EvaluationContextType } from "./evaluation.types";

// Resultado calculado (nunca persistido — sempre derivado on-demand a
// partir das Evaluations "completed" no momento da leitura, RDN-4 §2.4).
export type ConsolidationMethod = "simpleMean" | "weightedMean";

export interface OutlierFlag {
  evaluationId: string;
  evaluatorId: string;
  evaluatorName: string;
  grade: number;
  deviation: number; // pontos de nota, não desvio-padrão
  discarded: boolean;
}

export interface ConsolidatedResult {
  contextType: EvaluationContextType;
  formAssignmentId: string;
  projectId: string;
  round: number;
  finalGrade: number;
  method: ConsolidationMethod;
  evaluationsConsidered: number;
  evaluationsDiscarded: number;
  outliers: OutlierFlag[];
  computedAt: string;
}
