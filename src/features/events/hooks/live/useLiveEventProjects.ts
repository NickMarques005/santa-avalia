import { useCallback } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import type { LiveEventProjectsQuery } from "@/features/events/types/event.live.project.types";
import { fetchLiveEventProjects } from "@/features/events/mocks/live";

const PAGE_SIZE = 12;

// Shape pensado pra plugar direto nas props de paginação do BaseGrid
// (loadMore/hasMore/isLoadingMore) — ver CurrentEventLiveProjectsPage. Os
// params de filtro/ordenação entram na queryKey, então trocar qualquer um
// refaz a listagem desde a página 1.
export function useLiveEventProjects(eventId: string | undefined, query: LiveEventProjectsQuery) {
  const result = useInfiniteQuery({
    queryKey: ["events", "live", eventId, "projects", query],
    queryFn: ({ pageParam }) =>
      fetchLiveEventProjects(eventId as string, { ...query, page: pageParam, pageSize: PAGE_SIZE }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((sum, page) => sum + page.items.length, 0);
      return loaded < lastPage.total ? allPages.length + 1 : undefined;
    },
    enabled: !!eventId,
  });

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
    isLoading: result.isLoading,
    isLoadingMore: isFetchingNextPage,
    hasMore: !!hasNextPage,
    loadMore,
  };
}
