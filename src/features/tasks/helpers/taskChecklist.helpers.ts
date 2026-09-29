import type { ManualTask } from "@/features/tasks/types/task.types";

export interface ChecklistProgress {
  total: number;
  done: number;
  percent: number;
}

export function getChecklistProgress(task: ManualTask): ChecklistProgress | null {
  const checklist = task.checklist;
  if (!checklist || checklist.length === 0) return null;

  const total = checklist.length;
  const done = checklist.filter((item) => item.done).length;
  return { total, done, percent: Math.round((done / total) * 100) };
}
