import { ActivityKind } from "@/shared/types/features/activity/activity.types";

export const activityKindLabelMap: Record<ActivityKind, string> = {
  login: "Login",
  logout: "Logout",
  project_submission: "Submissão de Projeto",
  project_update: "Atualização de Projeto",
  evaluation_created: "Avaliação Criada",
  evaluation_updated: "Avaliação Atualizada",
  comment: "Comentário",
  system: "Sistema",
  notification: "Notificação",
  info: "Informação",
  task_assigned: "Tarefa Atribuída",
  task_completed: "Tarefa Concluída",
  form_published: "Formulário Publicado",
  report_generated: "Relatório Gerado",
  import_finished: "Importação Concluída",
};