import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { ManualTask, ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { MyTaskSortOrder } from "@/features/tasks/types/task-controls.types";
import { fetchMyTasksPage } from "./helpers/fetchMyTasksPage.helper.api";

const DEFAULT_LIMIT = 20;

interface UseGetMyTasksArgs {
  page?: number;
  limit?: number;
  enabled?: boolean;
  status?: ManualTaskStatus | "all";
  priority?: TaskPriority | "all";
  overdue?: boolean;
  sort?: MyTaskSortOrder;
}

// Paginação numerada (não infinita) — mesmo padrão de useListEventDisciplines,
// pra combinar com o BaseList/BaseGrid usePagination já usado em
// MyTasksRenderer.
export function useGetMyTasks({
  page = 1,
  limit = DEFAULT_LIMIT,
  enabled = true,
  status,
  priority,
  overdue,
  sort,
}: UseGetMyTasksArgs = {}) {
  const key = [
    "tasks",
    "mine",
    page,
    limit,
    status ?? null,
    priority ?? null,
    overdue ?? null,
    sort ?? null,
  ] as const;

  return useQuery<PaginatedResult<ManualTask>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchMyTasksPage({
        pageParam: page,
        limit,
        extraQuery: { status, priority, overdue, sort },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetMyTasks;
