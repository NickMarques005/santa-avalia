import { useRef } from "react";
import { InfiniteData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  MyEventItem,
  MyEventsCounts,
  MyEventsMeta,
} from "@/features/events/types/event.item.types";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import type { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import {
  mapMyEventStatusToStatus,
  mapMyEventStatusToIsPublished,
} from "@/features/events/helpers/eventFilterMapper";

interface UseMyEventsServiceOpts {
  username?: string;
  limit?: number;
  enabled?: boolean;
  sort?: string;
  statusFilter?: MyEventStatusFilterValue;
  search?: string;
  updatedFilter?: string;
  lifecycle?: "active" | "archived";
}

function flattenPages(
  data?: InfiniteData<PaginatedResult<MyEventItem, MyEventsMeta>>,
): MyEventItem[] {
  return data?.pages.flatMap((p) => p.data ?? []) ?? [];
}

function extractCounts(
  data?: InfiniteData<PaginatedResult<MyEventItem, MyEventsMeta>>,
): MyEventsCounts | undefined {
  return data?.pages[0]?.meta?.counts;
}

export function useMyEventsService({
  username,
  limit = 10,
  enabled = true,
  sort,
  statusFilter,
  search,
  updatedFilter,
  lifecycle,
}: UseMyEventsServiceOpts = {}) {
  const status = mapMyEventStatusToStatus(statusFilter);
  const isPublished = mapMyEventStatusToIsPublished(statusFilter);

  const eventsQuery = useGetMyEvents({
    username,
    limit,
    enabled,
    sort,
    status,
    isPublished,
    search,
    updatedFilter,
    lifecycle,
  });

  const rawCounts = extractCounts(eventsQuery.data);

  // Persiste os counts anteriores enquanto novos dados carregam.
  // Evita que as abas fiquem sem contagem durante a transição de filtros.
  const countsRef = useRef<MyEventsCounts | undefined>(undefined);
  if (rawCounts !== undefined) {
    countsRef.current = rawCounts;
  }
  const counts = rawCounts ?? countsRef.current;

  return {
    events: flattenPages(eventsQuery.data),
    counts,
    fetchNextPage: eventsQuery.fetchNextPage,
    hasNextPage: Boolean(eventsQuery.hasNextPage),
    isFetchingNextPage: eventsQuery.isFetchingNextPage,
    refetch: eventsQuery.refetch,
    isLoading: eventsQuery.isLoading,
    isFetching: eventsQuery.isFetching,
    query: eventsQuery,
  };
}