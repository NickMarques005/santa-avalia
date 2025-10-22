import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";

export interface LatestEvaluationGridProps {
  evaluations: FormattedEvaluation[];
  filterType: string;
  isLoading?: boolean;
  onSelectEvaluation?: (evaluation: FormattedEvaluation) => void;
  handleToggleMenu: (evaluationId: string) => void;
  isMenuOpen: boolean;
}