import { ConsolidatedResult } from "@/features/evaluations/types/evaluation.consolidation.types";

export interface ConsolidatedScoreSummaryProps {
  result: ConsolidatedResult;
  maxScore: number;
}
