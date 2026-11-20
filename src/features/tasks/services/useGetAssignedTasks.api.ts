import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { AssignedTaskItemData } from "@/features/tasks/types/task.item.types";
import type { ManualTaskStatus } from "@/features/tasks/types/task.types";

const DEFAULT_LIMIT = 20;

/** Com `recentDoneDays`: recorte vazio → o back devolve as últimas concluídas e marca "recentDone". */
export interface AssignedTasksMeta {
  fallback?: "recentDone";
}

interface UseGetAssignedTasksArgs {
  page?: number;
  limit?: number;
  status?: ManualTaskStatus | "all";
  /** Recorte da checklist do Home: abertas + concluídas nos últimos N dias. */
  recentDoneDays?: number;
  enabled?: boolean;
}

// GET /tasks/assigned — projeção leve (AssignedTaskItemData) de "minhas tarefas"
// (pessoais + atribuídas em evento/projeto). Alimenta ChecklistSection/
// TaskProgressSection do Home.
export function useGetAssignedTasks({
  page = 1,
  limit = DEFAULT_LIMIT,
  status,
  recentDoneDays,
  enabled = true,
}: UseGetAssignedTasksArgs = {}) {
  const key = ["tasks", "assigned", page, limit, status ?? null, recentDoneDays ?? null] as const;

  return useQuery<PaginatedResult<AssignedTaskItemData, AssignedTasksMeta | undefined>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<AssignedTaskItemData, AssignedTasksMeta | undefined>({
        endpoint: TASK_ENDPOINTS.LIST_ASSIGNED,
        query: { page, limit, status: status && status !== "all" ? status : undefined, recentDoneDays },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetAssignedTasks;
