import { useCallback } from "react";
import type { LiveEventProjectsQuery } from "@/features/events/types/event.live.project.types";
import { useGetLiveProjects } from "@/features/events/subfeatures/live/services";

// Shape pensado pra plugar direto nas props de paginação do BaseGrid
// (loadMore/hasMore/isLoadingMore) — ver CurrentEventLiveProjectsPage. Os
// params de filtro/ordenação entram na queryKey, então trocar qualquer um
// refaz a listagem desde a página 1.
export function useLiveEventProjects(eventId: string | undefined, query: LiveEventProjectsQuery) {
  const result = useGetLiveProjects({ eventId, query });

  const { hasNextPage, isFetchingNextPage, fetchNextPage } = result;

  const loadMore = useCallback(async () => {
    if (hasNextPage && !isFetchingNextPage) await fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const pages = result.data?.pages ?? [];
  const firstPage = pages[0];

  return {
    projects: pages.flatMap((page) => page.items),
    total: firstPage?.total ?? 0,
    summary: firstPage?.summary,
    facets: firstPage?.facets,
    targets: firstPage?.targets,
    isLoading: result.isLoading,
    isLoadingMore: isFetchingNextPage,
    hasMore: !!hasNextPage,
    loadMore,
  };
}
