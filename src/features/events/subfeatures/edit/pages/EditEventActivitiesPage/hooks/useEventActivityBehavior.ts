import { useCallback, useMemo, useState } from "react";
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

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput({
    debounceMs: 300,
    minLength: 1,
  });

  const { scope, unreadOnly, sort, startDate, endDate } = filters;

  // Página atual + itens das páginas anteriores. Filtro mudou: volta para a página 1 e descarta o acumulado —
  // ajustado no próprio render (não num effect), senão existe um quadro com a busca concluída e a lista ainda
  // vazia, e o fallback de "nenhuma atividade" pisca antes dos itens.
  const filterKey = JSON.stringify([eventId, scope, unreadOnly, sort, startDate, endDate, debouncedSearch]);
  const [paging, setPaging] = useState({ filterKey, page: 1, previous: [] as EventActivity[] });
  if (paging.filterKey !== filterKey) setPaging({ filterKey, page: 1, previous: [] });
  const { page } = paging;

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
  const { data, isFetching, isPlaceholderData, refetch } = query;

  // A lista sai direto dos dados. Placeholder (keepPreviousData: página/recorte anterior) não conta: até a
  // resposta certa chegar, ficam só as páginas anteriores — vazio na página 1, o que mantém o skeleton.
  const current = data && !isPlaceholderData && data.page === page ? data.data : null;
  const items = useMemo(
    () => (current ? [...paging.previous, ...current] : paging.previous),
    [current, paging.previous],
  );

  const resetPagination = useCallback(
    () => setPaging((prev) => ({ ...prev, page: 1, previous: [] })),
    [],
  );

  const loadMore = useCallback(() => {
    if (!data?.hasMore || isPlaceholderData) return;
    setPaging((prev) => ({ ...prev, page: prev.page + 1, previous: items }));
  }, [data?.hasMore, isPlaceholderData, items]);

  const refreshActivities = useCallback(async () => {
    resetPagination();
    await refetch();
  }, [refetch, resetPagination]);

  return {
    localActivities: items,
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
