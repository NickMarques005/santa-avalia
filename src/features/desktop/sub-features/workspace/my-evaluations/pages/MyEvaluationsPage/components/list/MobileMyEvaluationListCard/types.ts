import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";

export interface MobileMyEvaluationListCardProps {
  evaluation: FormattedEvaluation;
  className?: string;
  onToggleMenu: () => void;
  isMenuOpen: boolean;
}