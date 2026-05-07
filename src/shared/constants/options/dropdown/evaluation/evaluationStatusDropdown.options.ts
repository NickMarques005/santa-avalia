import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EvaluationStatus } from "@/shared/types/features/evaluation/evaluation.types";

export type EvaluationStatusDropdownOption = EvaluationStatus | "all";

export const evaluationStatusDropdownOptions: SelectDropdownOption<EvaluationStatusDropdownOption>[] = [
  { value: "all", label: "Todas" },
  { value: "available", label: "Disponível" },
  { value: "in_progress", label: "Em andamento" },
  { value: "paused", label: "Pausada" },
  { value: "completed", label: "Concluída" },
  { value: "not_evaluated", label: "Não avaliada" },
  { value: "no_show", label: "Grupo não compareceu" },
];