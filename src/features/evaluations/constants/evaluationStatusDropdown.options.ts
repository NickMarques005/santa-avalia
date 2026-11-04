import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

export type EvaluationStatusDropdownOption = EvaluationStatus | "all";

export const evaluationStatusDropdownOptions: SelectDropdownOption<EvaluationStatusDropdownOption>[] = [
  { value: "all", label: "Todas" },
  { value: "available", label: "Disponível" },
  { value: "overdue", label: "Atrasada" },
  { value: "in_progress", label: "Em andamento" },
  { value: "completed", label: "Concluída" },
  { value: "not_evaluated", label: "Não avaliada" },
  { value: "no_show", label: "Grupo não compareceu" },
];