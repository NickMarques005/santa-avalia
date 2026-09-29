import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TaskRelatedType } from "@/features/tasks/types/task.types";

// "evaluation" e "report" ficam fora por enquanto — essas telas de recurso
// ainda são 100% mock (EditEvaluationResourcePage/EditReportResourcePage),
// sem endpoint real de listagem, então uma task nunca teria `related.type`
// nesses valores. Reintroduzir aqui quando essas telas saírem do mock.
export const eventTaskRelatedTypeOptions: SelectDropdownOption<TaskRelatedType>[] = [
  { value: "event", label: "Evento" },
  { value: "project", label: "Projeto" },
  { value: "form", label: "Formulário" },
  { value: "form-builder", label: "Construtor" },
];