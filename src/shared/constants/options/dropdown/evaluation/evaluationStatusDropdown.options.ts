import { EvaluationStatusDropdownOption } from "@/features/desktop/sub-features/workspace/my-evaluations/pages/MyEvaluationsPage/components/toolbar/MyEvaluationsToolbar/components/EvaluationStatusDropdown/types";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const evaluationStatusDropdownOptions: SelectDropdownOption<EvaluationStatusDropdownOption>[] = [
  { value: "all", label: "Todas" },
  { value: "available", label: "Disponível" },
  { value: "in_progress", label: "Em andamento" },
  { value: "paused", label: "Pausada" },
  { value: "completed", label: "Concluída" },
  { value: "not_evaluated", label: "Não avaliada" },
  { value: "no_show", label: "Grupo não compareceu" },
];