import { ConsolidatedResult } from "@/features/evaluations/types/evaluation.consolidation.types";

export interface ConsolidatedScoreSummaryProps {
  result: ConsolidatedResult;
  // Apresentação: sem descarte, a contagem de descartadas some.
  hideDiscards?: boolean;
}
