import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { FeaturedEventItem } from "@/shared/types/features/event/event.item.types";

export interface UseGetFeaturedEventsParams {
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export function useGetFeaturedEvents({
  page = 1,
  limit = 10,
  enabled = true,
}: UseGetFeaturedEventsParams = {}): UseQueryResult<
  PaginatedResult<FeaturedEventItem>,
  Error
> {
  const key = ["events", "featured", { page, limit }] as const;

  return useQuery<PaginatedResult<FeaturedEventItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<FeaturedEventItem>({
        endpoint: EVENT_ENDPOINTS.FEATURED,
        query: { page, limit },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });
}
