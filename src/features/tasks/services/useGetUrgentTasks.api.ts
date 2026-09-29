import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

const DEFAULT_LIMIT = 7;

// GET /tasks/urgent — já ordenado pelo backend (proximidade de prazo, depois
// prioridade). Não reordenar no cliente.
export function useGetUrgentTasks(opts?: { limit?: number; enabled?: boolean }) {
  const limit = opts?.limit ?? DEFAULT_LIMIT;

  return useRequestQuery<ManualTask[]>(
    ["tasks", "urgent", limit],
    { endpoint: TASK_ENDPOINTS.URGENT, method: "GET", queryParams: { limit } },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      select: (raw) => unwrapEnvelope<ManualTask[]>(raw, []),
    },
  );
}

export default useGetUrgentTasks;
