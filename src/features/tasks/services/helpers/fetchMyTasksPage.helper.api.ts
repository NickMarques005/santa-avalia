import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask, ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { MyTaskSortOrder } from "@/features/tasks/types/task-controls.types";

interface FetchMyTasksPageArgs {
  pageParam: number;
  limit: number;
  extraQuery?: {
    status?: ManualTaskStatus | "all";
    priority?: TaskPriority | "all";
    overdue?: boolean;
    sort?: MyTaskSortOrder;
  };
}

// Backend só aceita sort:"recent"|"oldest"|"dueSoon" — não há um "urgent"
// server-side (isso exigiria ponderar prioridade+prazo, que só o backend
// pode fazer de forma estável entre páginas). "dueSoon" é o analog mais
// próximo pra essa opção de UI.
function toBackendSort(sort?: MyTaskSortOrder): "recent" | "oldest" | "dueSoon" | undefined {
  if (!sort) return undefined;
  return sort === "urgent" ? "dueSoon" : sort;
}

export async function fetchMyTasksPage({
  pageParam,
  limit,
  extraQuery,
}: FetchMyTasksPageArgs): Promise<PaginatedResult<ManualTask>> {
  const { status, priority, overdue, sort } = extraQuery ?? {};

  return fetchPagination<ManualTask>({
    endpoint: TASK_ENDPOINTS.LIST_MINE,
    query: {
      page: pageParam,
      limit,
      status: status && status !== "all" ? status : undefined,
      priority: priority && priority !== "all" ? priority : undefined,
      overdue: overdue || undefined,
      sort: toBackendSort(sort),
    },
  });
}
