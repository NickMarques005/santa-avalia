import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { TaskActivity } from "@/features/tasks/types/task-activity.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

const DEFAULT_LIMIT = 10;

// GET /tasks/recent-activity — feed de EventActivity (kind em "task-*")
// entre os eventos do usuário, já ordenado pelo backend.
export function useGetRecentTaskActivity(opts?: { limit?: number; enabled?: boolean }) {
  const limit = opts?.limit ?? DEFAULT_LIMIT;

  return useRequestQuery<TaskActivity[]>(
    ["tasks", "recent-activity", limit],
    { endpoint: TASK_ENDPOINTS.RECENT_ACTIVITY, method: "GET", queryParams: { limit } },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      select: (raw) => unwrapEnvelope<TaskActivity[]>(raw, []),
    },
  );
}

export default useGetRecentTaskActivity;
