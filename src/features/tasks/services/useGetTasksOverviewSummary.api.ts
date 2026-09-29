import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { TasksOverviewSummary } from "@/features/tasks/types/task-overview-summary.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

const EMPTY_SUMMARY: TasksOverviewSummary = {
  pendingCount: 0,
  criticalCount: 0,
  dueTodayCount: 0,
  newTasksCount: 0,
  upcomingDueCount: 0,
  overdueCount: 0,
  completionRate: 0,
  completionDeltaPct: 0,
  completionHistory: [],
};

// GET /tasks/overview-summary — heurísticas de primeira versão, ainda não
// validadas com produto (RDN Tasks §9/§14).
export function useGetTasksOverviewSummary(opts?: { enabled?: boolean }) {
  return useRequestQuery<TasksOverviewSummary>(
    ["tasks", "overview-summary"],
    { endpoint: TASK_ENDPOINTS.OVERVIEW_SUMMARY, method: "GET" },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      select: (raw) => unwrapEnvelope<TasksOverviewSummary>(raw, EMPTY_SUMMARY),
    },
  );
}

export default useGetTasksOverviewSummary;
