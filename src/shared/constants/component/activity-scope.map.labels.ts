import { ActivityScope } from "@/shared/types/features/activity/activity.types";

export const activityScopeLabelMap: Record<ActivityScope, string> = {
  app: "Aplicativo",
  event: "Evento",
  project: "Projeto",
  evaluation: "Avaliação",
  form: "Formulário",
  task: "Tarefa",
  user: "Usuário",
  system: "Sistema",
  notification: "Notificação",
  report: "Relatório",
};
