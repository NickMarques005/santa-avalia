import { useCallback, useEffect, useRef, useState } from "react";
import { EventActivity } from "@/features/activities/types/activity.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import type { EventActivityQuery } from "@/features/activities/services/activity.dto.types";

interface UseEventActivityDataOptions {
  pageSize?: number;
}

export type EventActivityResolvedFilters = Omit<EventActivityQuery, "page" | "limit" | "search">;

// Wrapper fino sobre GET /events/:eventId/activities — pagina de verdade
// (concatena páginas conforme loadMore avança), sem filtrar nada em
// memória. Os filtros resolvidos (scope/período/não-lidas/ordenação) vêm de
// useEventActivityControls; a busca é ownership deste hook (mesmo padrão de
// antes) porque ela precisa do debounce antes de virar query param.
export function useEventActivityBehavior(
  eventId: string,
  filters: EventActivityResolvedFilters,
  options: UseEventActivityDataOptions = {},
) {
  const { pageSize = 20 } = options;

  const [page, setPage] = useState(1);
  const [accumulated, setAccumulated] = useState<EventActivity[]>([]);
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

  const query = useGetEventActivities({
    eventId,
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

  // Qualquer filtro mudando invalida o que já foi acumulado — volta pra
  // página 1 e descarta o acumulado (evita misturar páginas de recortes
  // diferentes).
  useEffect(() => {
    setPage(1);
    setAccumulated([]);
    lastAppendedPageRef.current = null;
  }, [eventId, scope, unreadOnly, sort, startDate, endDate, debouncedSearch]);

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
