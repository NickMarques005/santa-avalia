import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";

export interface CompactHorizontalEvaluationCardProps {
  evaluation: FormattedEvaluation;
  className?: string;
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}