import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect, useMemo, useState } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useGetEventTasks } from "@/features/tasks/services/useGetEventTasks.api";
import type { ManualTaskStatus, TaskPriority } from "@/features/tasks/types/task.types";
import type { EventTasksSortOrder } from "@/features/tasks/types/task-controls.types";

const PAGE_LIMIT = GRID_PAGE_SIZE;

interface UseEventTasksBehaviorParams {
  eventFilter: string[];
  statusFilter: ManualTaskStatus | "all";
  priorityFilter: TaskPriority | "all";
  overdueOnly: boolean;
  sortOrder: EventTasksSortOrder;
}

// GET /tasks/events não tem parâmetro de busca textual (RDN Tasks §6) — só
// filtra a página já carregada (client-side), mesmo padrão/ressalva de
// useMyTaskBehavior.
export function useEventTasksBehavior({
  eventFilter,
  statusFilter,
  priorityFilter,
  overdueOnly,
  sortOrder,
}: UseEventTasksBehaviorParams) {
  const [page, setPage] = useState(1);

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput({
    debounceMs: 300,
    minLength: 1,
  });

  useEffect(() => {
    setPage(1);
  }, [eventFilter, statusFilter, priorityFilter, overdueOnly, sortOrder, debouncedSearch]);

  const query = useGetEventTasks({
    eventId: eventFilter.length > 0 ? eventFilter : undefined,
    page,
    limit: PAGE_LIMIT,
    status: statusFilter,
    priority: priorityFilter,
    overdue: overdueOnly,
    sort: sortOrder,
  });

  const tasks = useMemo(() => {
    const pageTasks = query.data?.data ?? [];
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return pageTasks;
    return pageTasks.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term) ||
        t.event?.label.toLowerCase().includes(term),
    );
  }, [query.data, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil((query.data?.total ?? 0) / PAGE_LIMIT));

  return {
    tasks,
    page,
    setPage,
    totalPages,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    initialLoading: query.isLoading,
    isRefreshing: query.isFetching && !query.isLoading,
    refetch: query.refetch,
  };
}
