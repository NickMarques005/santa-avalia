import { useCallback, useMemo } from "react";
import type { LiveEvaluationsQuery } from "@/features/events/types/event.live.evaluation.types";
import { useGetLiveEvaluations } from "@/features/events/subfeatures/live/services";
import { mergeLiveEvaluationPages } from "@/features/events/subfeatures/live/helpers/mergeLiveEvaluationPages";

const EMPTY_SECTION_COUNTS = { active: 0, future: 0, ended: 0, unassigned: 0 } as const;

// Shape pensado pra plugar direto nas props de paginação do VirtualizedList (onLoadMore/hasMore/isLoadingMore) — ver
// EvaluationsBoard. As páginas são fundidas numa hierarquia só (sessão → projeto → vínculo): uma sessão cujas avaliações
// continuam na página seguinte é ATUALIZADA, não repetida.
export function useLiveEvaluations(eventId: string | undefined, query: LiveEvaluationsQuery) {
  const result = useGetLiveEvaluations({ eventId, query });
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = result;

  const loadMore = useCallback(async () => {
    if (hasNextPage && !isFetchingNextPage) await fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const pages = result.data?.pages;
  const groups = useMemo(() => mergeLiveEvaluationPages(pages ?? []), [pages]);
  const firstPage = pages?.[0];

  return {
    groups,
    total: firstPage?.total ?? 0,
    sectionCounts: firstPage?.sectionCounts ?? EMPTY_SECTION_COUNTS,
    facets: firstPage?.facets,
    targets: firstPage?.targets,
    // Quem não gerencia só vê as próprias avaliações — a tela esconde o seletor Minhas/Todas.
    canViewAll: firstPage?.canViewAll ?? true,
    isLoading: result.isLoading,
    // Filtro/busca trocados: a lista anterior fica na tela (placeholder) até a nova chegar.
    isRefreshing: result.isPlaceholderData,
    isLoadingMore: isFetchingNextPage,
    hasMore: !!hasNextPage,
    loadMore,
  };
}
