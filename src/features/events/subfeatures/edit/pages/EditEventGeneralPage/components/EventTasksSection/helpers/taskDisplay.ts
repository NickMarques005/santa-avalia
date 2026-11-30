import type { EventGeneralTaskItem } from "@/features/events/types/event.general.types";

export const TASK_SCOPE_LABEL: Record<EventGeneralTaskItem["scope"], string> = {
  event: "Evento",
  project: "Projeto",
};

export const TASK_STATUS_LABEL: Record<EventGeneralTaskItem["status"], string> = {
  todo: "A fazer",
  in_progress: "Em andamento",
  blocked: "Bloqueada",
};

/**
 * Progresso (0-100) a partir do checklist da tarefa. `null` quando ela não tem checklist
 * — nesse caso não há número honesto pra mostrar (o status faz esse papel).
 */
export function getTaskProgress(task: EventGeneralTaskItem): number | null {
  if (!task.checklist || task.checklist.total === 0) return null;
  return Math.round((task.checklist.done / task.checklist.total) * 100);
}
