import { AppTask } from "@/shared/types/features/task/task.types";

/**
 * Retorna as tarefas mais antigas que não foram concluídas
 */
export function getOldestIncompleteTasks(
  tasks: AppTask[],
  limit: number = 10
): AppTask[] {
  return tasks
    .filter((task) => task.status !== "done" && task.status !== "cancelled")
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateA - dateB; // Mais antigas primeiro
    })
    .slice(0, limit);
}

/**
 * Calcula o progresso do evento baseado nas tarefas
 */
export function calculateEventProgress(tasks: AppTask[]): number {
  if (tasks.length === 0) return 0;

  const completedTasks = tasks.filter((task) => task.status === "done").length;

  return Math.round((completedTasks / tasks.length) * 100);
}

/**
 * Determina o status do evento baseado no progresso (Exemplo)
 */
export function getEventProgressStatus(
  progress: number
): "draft" | "published" | "in_progress" | "completed" {
  if (progress === 0) return "draft";
  if (progress === 100) return "completed";
  if (progress >= 50) return "in_progress";
  return "published";
}
