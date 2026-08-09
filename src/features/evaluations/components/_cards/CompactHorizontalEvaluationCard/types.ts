import { FormattedEvaluation } from "@/features/evaluations/types/evaluation.types";

export interface CompactHorizontalEvaluationCardProps {
  evaluation: FormattedEvaluation;
  className?: string;
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}