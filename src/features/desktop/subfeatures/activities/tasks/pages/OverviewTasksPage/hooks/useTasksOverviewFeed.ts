import { useMemo } from "react";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { getNextActions, getUrgentTasks } from "../helpers/taskOverview.helpers";
import { TasksOverviewSummary } from "../types/task-overview-summary.types";

interface UseTasksOverviewFeedParams {
  summary: TasksOverviewSummary; // vem do backend — GET /tasks/overview-summary
  nextActionsTasks: ManualTask[]; // idem — já filtrado/ordenado por urgência no servidor
  urgentTasks: ManualTask[]; // idem
}

// Este hook não calcula agregação nenhuma — só organiza o que o backend já
// entregou pronto. Um eventual fallback client-side (ex: mock sem backend)
// deve ficar isolado num helper de mock próprio, nunca aqui.
export function useTasksOverviewFeed({
  summary, nextActionsTasks, urgentTasks,
}: UseTasksOverviewFeedParams) {
  return useMemo(() => ({
    ...summary,
    nextActions: getNextActions(nextActionsTasks, 3),
    urgentTasks: getUrgentTasks(urgentTasks, 0, 5),
  }), [summary, nextActionsTasks, urgentTasks]);
}