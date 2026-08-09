import { FormattedEvaluation } from "@/features/evaluations/types/evaluation.types";

export interface DefaultEvaluationGridCardProps {
  evaluation: FormattedEvaluation;
  className?: string;
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  onClick?: () => void;
}