import { EventActivityScope } from "@/features/activities/types/activity.types";

export const activityScopeLabelMap: Record<EventActivityScope, string> = {
  "event-info": "Evento",
  project: "Projetos",
  evaluation: "Avaliações",
  report: "Relatórios",
  form: "Formulários",
  "manage-user": "Usuários",
  "form-builder": "Construtor",
  task: "Tarefas",
  resource: "Recursos",
  "event-settings": "Configurações",
  discipline: "Disciplinas",
  default: "Geral",
};

export function getActivityScopeLabel(scope: EventActivityScope | "all"): string {
  if (scope === "all") return "todas";
  return activityScopeLabelMap[scope] ?? scope;
}