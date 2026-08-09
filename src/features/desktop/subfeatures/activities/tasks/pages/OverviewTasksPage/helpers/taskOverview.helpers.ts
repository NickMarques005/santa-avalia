import { format } from "date-fns";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { compareTasksByUrgency } from "@/features/tasks/helpers/taskUrgency.helpers";

// Monta o subtítulo curto das "Próximas ações" — assunção: related.label +
// event.label. Trocar a fonte aqui se existir um resumo redigido à parte.
export function buildTaskContextSubtitle(task: ManualTask): string {
  const parts = [task.related?.label, task.event?.label ?? (task.scope === "personal" ? "Pessoal" : undefined)];
  return parts.filter(Boolean).join(" • ");
}

// "Próximas ações": sem horário, formato compacto.
export function formatShortDueLabel(dueDate?: string | null): string {
  if (!dueDate) return "Sem prazo";
  const date = new Date(dueDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dueDay = new Date(date); dueDay.setHours(0, 0, 0, 0);
  const diffDays = Math.round((dueDay.getTime() - today.getTime()) / 86_400_000);

  if (diffDays === 0) return "Hoje";
  if (diffDays === 1) return "Amanhã";
  return format(date, "dd/MM");
}

// "Urgentes — próximas": mostra horário quando a tarefa tem hora definida.
export function formatUrgentDueLabel(dueDate?: string | null): string {
  if (!dueDate) return "Sem prazo";
  const date = new Date(dueDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dueDay = new Date(date); dueDay.setHours(0, 0, 0, 0);
  const diffDays = Math.round((dueDay.getTime() - today.getTime()) / 86_400_000);
  const hasTime = date.getHours() !== 0 || date.getMinutes() !== 0;
  const timeStr = hasTime ? format(date, "HH:mm") : null;

  if (diffDays === 0) return timeStr ? `Hoje, ${timeStr}` : "Hoje";
  if (diffDays === 1) return timeStr ? `Amanhã, ${timeStr}` : "Amanhã";
  return format(date, "dd/MM/yyyy");
}

export function getNextActions(tasks: ManualTask[], limit = 3): ManualTask[] {
  return [...tasks].sort(compareTasksByUrgency).slice(0, limit);
}

// Fatia seguinte à de "Próximas ações", pra não repetir os mesmos itens
// nas duas seções — usado só como fallback client-side; o ideal é o
// backend já entregar as duas queries sem sobreposição.
export function getUrgentTasks(tasks: ManualTask[], skip = 0, limit = 5): ManualTask[] {
  return [...tasks].sort(compareTasksByUrgency).slice(skip, skip + limit);
}