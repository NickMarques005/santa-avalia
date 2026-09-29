import { Evaluation } from "@/features/evaluations/types/evaluation.types";
import { OutlierFlag } from "@/features/evaluations/types/evaluation.consolidation.types";

export interface PerEvaluatorBreakdownProps {
  evaluations: Evaluation[];
  outliers: OutlierFlag[];
  maxScore: number;
  evaluatorName: (evaluatorId: string) => string;
  evaluatorAvatar: (evaluatorId: string) => string | undefined;
  evaluatorRole: (evaluatorId: string) => string | undefined;
  onToggleDiscard: (evaluationId: string, discarded: boolean) => void;
  onViewDetails: (evaluationId: string) => void;
  pendingEvaluationId?: string | null;
}
