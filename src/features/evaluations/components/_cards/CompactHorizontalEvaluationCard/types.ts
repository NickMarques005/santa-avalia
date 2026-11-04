import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface CompactHorizontalEvaluationCardProps {
  evaluation: BaseEvaluationItem;
  className?: string;
  // Menu de ações próprio (gestão: ver, resultados, bloquear, reabrir, descartar…). Sem ele, monta a partir de onView/onEdit/onDelete.
  menuOptions?: ActionDropdownOption[];
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}