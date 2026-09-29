import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask, ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { EventTasksSortOrder } from "@/features/tasks/types/task-controls.types";

interface FetchEventTasksPageArgs {
  pageParam: number;
  limit: number;
  extraQuery?: {
    eventId?: string | string[];
    status?: ManualTaskStatus | "all";
    priority?: TaskPriority | "all";
    overdue?: boolean;
    sort?: EventTasksSortOrder;
  };
}

export async function fetchEventTasksPage({
  pageParam,
  limit,
  extraQuery,
}: FetchEventTasksPageArgs): Promise<PaginatedResult<ManualTask>> {
  const { eventId, status, priority, overdue, sort } = extraQuery ?? {};

  return fetchPagination<ManualTask>({
    endpoint: TASK_ENDPOINTS.LIST_EVENTS,
    query: {
      page: pageParam,
      limit,
      eventId,
      status: status && status !== "all" ? status : undefined,
      priority: priority && priority !== "all" ? priority : undefined,
      overdue: overdue || undefined,
      sort,
    },
  });
}
