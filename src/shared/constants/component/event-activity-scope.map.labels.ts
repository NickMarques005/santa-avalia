import { EventActivityScope } from "@/shared/types/features/activity/activity.types";

export const eventActivityScopeLabelMap: Record<EventActivityScope, string> = {
  project: "Projeto",
  evaluation: "Avaliação",
  form: "Formulário",
  "form-builder": "Form Builder",
  "event-settings": "Configurações",
  chat: "Chat",
  resource: "Recurso",
  report: "Relatório",
  "manage-user": "Gerenciamento",
  task: "Tarefa",
  default: "Evento"
};
