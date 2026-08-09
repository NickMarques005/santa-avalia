import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { ManualTask } from "@/features/tasks/types/task.types";

export type DueTone = "overdue" | "today" | "soon" | "normal" | "none";

export interface DueInfo {
  text: string;
  tone: DueTone;
}

export function getDueInfo(task: ManualTask): DueInfo {
  if (!task.dueDate) return { text: "Sem prazo", tone: "none" };

  const due = new Date(task.dueDate);
  const dueStart = new Date(due).setHours(0, 0, 0, 0);
  const todayStart = new Date().setHours(0, 0, 0, 0);
  const diffDays = Math.round((dueStart - todayStart) / 86_400_000);

  if (task.status === "done") {
    return {
      text:
        diffDays === 0
          ? "Concluída hoje"
          : `Concluída em ${format(due, "d 'de' MMM", { locale: ptBR })}`,
      tone: "normal",
    };
  }

  if (diffDays < 0) {
    const days = Math.abs(diffDays);
    return {
      text: `Atrasada há ${days} dia${days !== 1 ? "s" : ""}`,
      tone: "overdue",
    };
  }
  if (diffDays === 0) return { text: "Vence hoje", tone: "today" };
  if (diffDays <= 3)
    return {
      text: `Vence em ${diffDays} dia${diffDays !== 1 ? "s" : ""}`,
      tone: "soon",
    };
  return { text: `Vence em ${diffDays} dias`, tone: "normal" };
}

export function isTaskOverdue(task: ManualTask): boolean {
  if (!task.dueDate) return false;
  if (task.status === "done" || task.status === "cancelled") return false;
  return new Date(task.dueDate).getTime() < Date.now();
}