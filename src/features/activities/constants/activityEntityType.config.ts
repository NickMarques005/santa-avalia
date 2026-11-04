import { ActivityEntityType } from "@/features/activities/types/activity.types";

export const activityEntityTypeLabelMap: Partial<
  Record<ActivityEntityType, string>
> = {
  "event-info": "Evento",
  project: "Projetos",
  evaluation: "Avaliações",
  "manage-user": "Usuários",
  "form-builder": "Construtor de formulários",
  form: "Formulários",
  "event-settings": "Configurações",
  resource: "Recursos",
  report: "Relatórios",
  default: "Outros",
  task: "Tarefas",
  system: "Sistema",
  notification: "Notificações",
  user: "Conta",
};

export function getActivityEntityTypeLabel(type?: string | null): string {
  if (!type) return activityEntityTypeLabelMap.default!;
  return (
    activityEntityTypeLabelMap[type as ActivityEntityType] ??
    activityEntityTypeLabelMap.default!
  );
}
