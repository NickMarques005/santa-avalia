import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TaskRelatedType } from "@/features/tasks/types/task.types";

export const eventTaskRelatedTypeOptions: SelectDropdownOption<TaskRelatedType>[] = [
  { value: "event", label: "Evento" },
  { value: "project", label: "Projeto" },
  { value: "form", label: "Formulário" },
  { value: "form-builder", label: "Construtor" },
  { value: "evaluation", label: "Avaliação" },
  { value: "report", label: "Relatório" },
];