import type { ManualTask, TaskPriority } from "@/features/tasks/types/task.types";

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

// Score de urgência: atrasada pesa mais que qualquer coisa a vencer;
// dentro de cada faixa, prioridade e proximidade do prazo desempatam.
function urgencyScore(task: ManualTask): number {
  const weight = PRIORITY_WEIGHT[task.priority ?? "medium"];
  if (!task.dueDate) return weight; // sem prazo: só a prioridade pesa

  const diffDays = (new Date(task.dueDate).getTime() - Date.now()) / 86_400_000;

  if (diffDays < 0) return 1000 + weight * 100 + Math.abs(diffDays); // atrasada
  return weight * 100 - diffDays; // a vencer: quanto mais perto, maior o score
}

export function compareTasksByUrgency(a: ManualTask, b: ManualTask): number {
  return urgencyScore(b) - urgencyScore(a);
}