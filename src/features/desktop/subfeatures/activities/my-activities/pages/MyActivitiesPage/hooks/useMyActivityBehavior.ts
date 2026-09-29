import { useCallback, useEffect, useRef, useState } from "react";
import { Activity } from "@/features/activities/types/activity.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useGetMyActivities } from "@/features/activities/services/useGetMyActivities.api";
import type { MyActivityQuery } from "@/features/activities/services/activity.dto.types";

interface UseMyActivityBehaviorOptions {
  pageSize?: number;
}

export type MyActivityResolvedFilters = Omit<MyActivityQuery, "page" | "limit" | "search">;

// Wrapper fino sobre GET /activities/mine — mesmo padrão de
// useEventActivityBehavior (RDN Activities), pagina de verdade em vez de
// filtrar um array carregado inteiro.
export function useMyActivityBehavior(
  filters: MyActivityResolvedFilters,
  options: UseMyActivityBehaviorOptions = {},
) {
  const { pageSize = 20 } = options;

  const [page, setPage] = useState(1);
  const [accumulated, setAccumulated] = useState<Activity[]>([]);
  // rastreia a última página efetivamente anexada (via data.page, não o
  // state `page`) — com keepPreviousData o hook expõe `data` da página
  // anterior por um render inteiro depois de `page` já ter avançado, e
  // reagir a esse `data` obsoleto duplica os itens da página anterior.
  const lastAppendedPageRef = useRef<number | null>(null);

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput({
    debounceMs: 300,
    minLength: 1,
  });

  const { scope, unreadOnly, sort, startDate, endDate } = filters;

  const query = useGetMyActivities({
    page,
    limit: pageSize,
    scope,
    search: debouncedSearch || undefined,
    unreadOnly,
    sort,
    startDate,
    endDate,
  });
  const { data, isFetching, refetch } = query;

  const resetPagination = useCallback(() => setPage(1), []);

  useEffect(() => {
    setPage(1);
    setAccumulated([]);
    lastAppendedPageRef.current = null;
  }, [scope, unreadOnly, sort, startDate, endDate, debouncedSearch]);

  useEffect(() => {
    if (!data || data.page === lastAppendedPageRef.current) return;
    lastAppendedPageRef.current = data.page;
    setAccumulated((prev) => (data.page === 1 ? data.data : [...prev, ...data.data]));
  }, [data]);

  const loadMore = useCallback(() => {
    if (data?.hasMore) setPage((p) => p + 1);
  }, [data?.hasMore]);

  const refreshActivities = useCallback(async () => {
    resetPagination();
    setAccumulated([]);
    await refetch();
  }, [refetch, resetPagination]);

  return {
    localActivities: accumulated,
    isRefreshing: isFetching && page === 1,
    isLoadingMore: isFetching && page > 1,
    hasMore: data?.hasMore ?? false,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refreshActivities,
    loadMore,
    resetPagination,
  };
}
