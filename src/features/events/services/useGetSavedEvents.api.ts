import { useInfiniteQuery } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { MyEventItem } from "@/features/events/types/event.item.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

const DEFAULT_LIMIT = 10;

interface UseGetSavedEventsArgs {
  limit?: number;
  enabled?: boolean;
}

export function useGetSavedEvents({
  limit = DEFAULT_LIMIT,
  enabled = true,
}: UseGetSavedEventsArgs = {}) {
  return useInfiniteQuery<PaginatedResult<MyEventItem, undefined>, Error>({
    queryKey: ["events", "saved", limit] as const,
    queryFn: ({ pageParam }): Promise<PaginatedResult<MyEventItem, undefined>> => {
      const page = typeof pageParam === "number" ? pageParam : Number(pageParam) || 1;

      return fetchPagination<MyEventItem>({
        endpoint: EVENT_ENDPOINTS.GET_SAVED_EVENTS,
        query: { page, limit },
      });
    },
    getNextPageParam: (last) => last.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetSavedEvents;
