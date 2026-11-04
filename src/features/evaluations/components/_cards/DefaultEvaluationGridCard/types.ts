import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";

export interface DefaultEvaluationGridCardProps {
  evaluation: BaseEvaluationItem;
  className?: string;
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  onClick?: () => void;
}