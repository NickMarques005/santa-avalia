import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect, useMemo, useState } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useGetMyTasks } from "@/features/tasks/services/useGetMyTasks.api";
import type { ManualTaskStatus } from "@/features/tasks/types/task.types";
import type { MyTaskSortOrder } from "@/features/tasks/types/task-controls.types";

const PAGE_LIMIT = GRID_PAGE_SIZE;

interface UseMyTaskBehaviorParams {
  statusFilter: ManualTaskStatus | "all";
  sortOrder: MyTaskSortOrder;
}

// GET /tasks/mine não tem parâmetro de busca textual (RDN Tasks §6) — o
// filtro/ordenação por status/prioridade/prazo é sempre server-side, mas a
// busca por texto só filtra a página já carregada (client-side), documentado
// aqui de propósito pra não parecer um bug se o resultado "sumir" itens de
// outras páginas.
export function useMyTaskBehavior({ statusFilter, sortOrder }: UseMyTaskBehaviorParams) {
  const [page, setPage] = useState(1);

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput({
    debounceMs: 300,
    minLength: 1,
  });

  useEffect(() => setPage(1), [statusFilter, sortOrder, debouncedSearch]);

  const query = useGetMyTasks({
    page,
    limit: PAGE_LIMIT,
    status: statusFilter,
    sort: sortOrder,
  });

  const tasks = useMemo(() => {
    const pageTasks = query.data?.data ?? [];
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return pageTasks;
    return pageTasks.filter(
      (t) =>
        t.title.toLowerCase().includes(term) || t.description?.toLowerCase().includes(term),
    );
  }, [query.data, debouncedSearch]);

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
