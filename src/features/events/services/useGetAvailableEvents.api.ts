import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { AppEventItem } from "@/features/events/types/event.item.types";
import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";

export interface AvailableEventsCounts {
  all: number;
  published: number;
  draft: number;
}

export interface AvailableEventsMeta {
  counts?: AvailableEventsCounts;
}

export interface UseGetAvailableEventsParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  status?: EventStatus[];
  isPublished?: boolean;
  period?: GlobalPeriodFilterValue;
  updatedPeriod?: GlobalPeriodFilterValue;
  savedOnly?: boolean;
  enabled?: boolean;
}

export function useGetAvailableEvents({
  page = 1,
  limit = 20,
  search,
  sort,
  status,
  isPublished,
  period,
  updatedPeriod,
  savedOnly,
  enabled = true,
}: UseGetAvailableEventsParams = {}): UseQueryResult<
  PaginatedResult<AppEventItem, AvailableEventsMeta>,
  Error
> {
  const key = [
    "events",
    "available",
    {
      page,
      limit,
      search: search ?? null,
      sort: sort ?? null,
      status: status ?? null,
      isPublished: isPublished ?? null,
      period: period ?? null,
      updatedPeriod: updatedPeriod ?? null,
      savedOnly: savedOnly ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<AppEventItem, AvailableEventsMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<AppEventItem, AvailableEventsMeta>({
        endpoint: EVENT_ENDPOINTS.AVAILABLE,
        query: {
          page,
          limit,
          search: search ?? undefined,
          sort: sort ?? undefined,
          status: status ?? undefined,
          isPublished: isPublished ?? undefined,
          period: period ?? undefined,
          updatedPeriod: updatedPeriod ?? undefined,
          savedOnly: savedOnly ?? undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}