import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { AssignedTaskItemData } from "@/features/tasks/types/task.item.types";
import type { ManualTaskStatus } from "@/features/tasks/types/task.types";

const DEFAULT_LIMIT = 20;

interface UseGetAssignedTasksArgs {
  page?: number;
  limit?: number;
  status?: ManualTaskStatus | "all";
  enabled?: boolean;
}

// GET /tasks/assigned — projeção leve (AssignedTaskItemData), qualquer
// escopo onde o usuário é assignee. Alimenta ChecklistSection/
// TaskProgressSection do dashboard Home.
export function useGetAssignedTasks({
  page = 1,
  limit = DEFAULT_LIMIT,
  status,
  enabled = true,
}: UseGetAssignedTasksArgs = {}) {
  const key = ["tasks", "assigned", page, limit, status ?? null] as const;

  return useQuery<PaginatedResult<AssignedTaskItemData>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<AssignedTaskItemData>({
        endpoint: TASK_ENDPOINTS.LIST_ASSIGNED,
        query: { page, limit, status: status && status !== "all" ? status : undefined },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetAssignedTasks;
