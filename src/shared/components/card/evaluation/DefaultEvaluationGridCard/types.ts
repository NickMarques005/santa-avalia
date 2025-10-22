import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";

export interface DefaultEvaluationGridCardProps {
  evaluation: FormattedEvaluation;
  className?: string;
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  onClick?: () => void;
}