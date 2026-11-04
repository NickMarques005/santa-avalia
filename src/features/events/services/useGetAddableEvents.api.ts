import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { AddableEventItem } from "@/features/events/types/event.addable.types";

interface UseGetAddableEventsParams {
  targetUserId: string | null;
  search?: string;
  page?: number;
  limit?: number;
}

// Eventos em que o usuário atual (organizador ou canManageMembers) pode adicionar/convidar `targetUserId`.
export function useGetAddableEvents({
  targetUserId,
  search = "",
  page = 1,
  limit = 6,
}: UseGetAddableEventsParams): UseQueryResult<PaginatedResult<AddableEventItem>, Error> {
  return useQuery<PaginatedResult<AddableEventItem>, Error>({
    queryKey: ["events", "addable", targetUserId, { search, page, limit }],
    queryFn: () =>
      fetchPagination<AddableEventItem>({
        endpoint: EVENT_ENDPOINTS.GET_ADDABLE_EVENTS,
        query: { targetUserId, page, limit, search: search || undefined },
      }),
    placeholderData: keepPreviousData,
    enabled: !!targetUserId,
    retry: 1,
  });
}

export default useGetAddableEvents;
