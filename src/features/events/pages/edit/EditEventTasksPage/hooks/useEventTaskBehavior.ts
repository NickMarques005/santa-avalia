import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect, useMemo, useState } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useGetEventTasks } from "@/features/tasks/services/useGetEventTasks.api";
import type { ManualTaskStatus, TaskPriority, TaskRelatedType } from "@/features/tasks/types/task.types";
import type { TaskSortOrder } from "./useEventTaskControls";

const PAGE_LIMIT = GRID_PAGE_SIZE;

interface UseEventTaskBehaviorParams {
  eventId: string | null;
  statusFilter: ManualTaskStatus | "all";
  priorityFilter: TaskPriority | "all";
  relatedTypeFilter: TaskRelatedType | "all";
  sortOrder: TaskSortOrder;
}

// GET /tasks/events não tem parâmetro de busca textual nem de relatedType
// (RDN Tasks §6) — os dois só filtram a página já carregada (client-side),
// mesma ressalva de useMyTaskBehavior/useEventTasksBehavior.
export function useEventTaskBehavior({
  eventId,
  statusFilter,
  priorityFilter,
  relatedTypeFilter,
  sortOrder,
}: UseEventTaskBehaviorParams) {
  const [page, setPage] = useState(1);

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput({
    debounceMs: 300,
    minLength: 1,
  });

  useEffect(() => {
    setPage(1);
  }, [eventId, statusFilter, priorityFilter, relatedTypeFilter, sortOrder, debouncedSearch]);

  const query = useGetEventTasks({
    eventId,
    page,
    limit: PAGE_LIMIT,
    status: statusFilter,
    priority: priorityFilter,
    sort: sortOrder,
  });

  const byRelated = useMemo(() => {
    const pageTasks = query.data?.data ?? [];
    if (relatedTypeFilter === "all") return pageTasks;
    return pageTasks.filter((t) => t.related?.type === relatedTypeFilter);
  }, [query.data, relatedTypeFilter]);

  const tasks = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return byRelated;
    return byRelated.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term) ||
        t.assignees?.some((a) => a.name.toLowerCase().includes(term)),
    );
  }, [byRelated, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil((query.data?.total ?? 0) / PAGE_LIMIT));

  return {
    tasks,
    page,
    setPage,
    totalPages,
    total: query.data?.total ?? 0,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    initialLoading: query.isLoading,
    isRefreshing: query.isFetching && !query.isLoading,
    refetch: query.refetch,
  };
}
