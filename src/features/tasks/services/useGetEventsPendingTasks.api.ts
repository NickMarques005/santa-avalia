import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventWithPendingTasks } from "@/features/tasks/types/event-pending-task.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

// GET /tasks/events-pending — rollup por evento, só eventos com
// pendingTasksCount > 0 (backend já filtra e computa severity).
export function useGetEventsPendingTasks(opts?: { enabled?: boolean }) {
  return useRequestQuery<EventWithPendingTasks[]>(
    ["tasks", "events-pending"],
    { endpoint: TASK_ENDPOINTS.LIST_EVENTS_PENDING, method: "GET" },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      select: (raw) => unwrapEnvelope<EventWithPendingTasks[]>(raw, []),
    },
  );
}

export default useGetEventsPendingTasks;
