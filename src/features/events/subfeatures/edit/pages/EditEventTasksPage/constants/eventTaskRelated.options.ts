import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TaskRelatedType } from "@/features/tasks/types/task.types";

// "evaluation" e "report" ficam fora: as telas desses recursos (EditEvaluationResourcePage/
// EditReportResourcePage) não têm listagem real, então nenhuma task teria `related.type` com esses valores.
export const eventTaskRelatedTypeOptions: SelectDropdownOption<TaskRelatedType>[] = [
  { value: "event", label: "Evento" },
  { value: "project", label: "Projeto" },
  { value: "form", label: "Formulário" },
  { value: "form-builder", label: "Construtor" },
];