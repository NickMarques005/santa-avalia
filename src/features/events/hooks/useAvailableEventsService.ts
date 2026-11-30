import type { AvailableEventSorterValue } from "@/features/events/subfeatures/view/pages/AvailableEventsPage/constants/availableEventsSorter.options";
import type { AvailableEventCategory } from "@/features/events/subfeatures/view/pages/AvailableEventsPage/hooks/useAvailableEventControls";
import {
  useGetAvailableEvents,
  type AvailableEventsCounts,
} from "@/features/events/services/useGetAvailableEvents.api";
import { useGetFeaturedEvents } from "@/features/events/services/useGetFeaturedEvents.api";
import type { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import {
  mapCategoryToIsPublished,
  mapLifecycleToStatuses,
} from "@/features/events/helpers/eventFilterMapper";

export interface UseAvailableEventsServiceParams {
  search?: string;
  category?: AvailableEventCategory;
  sorter?: AvailableEventSorterValue;
  statusFilter?: EventLifecycleFilterValue;
  periodFilter?: GlobalPeriodFilterValue;
  updatedFilter?: GlobalPeriodFilterValue;
  savedOnly?: boolean;
  page?: number;
  limit?: number;
  featuredPage?: number;
  featuredLimit?: number;
  enabled?: boolean;
}

export function useAvailableEventsService({
  search,
  category,
  sorter,
  statusFilter,
  periodFilter,
  updatedFilter,
  savedOnly,
  page = 1,
  limit = 20,
  featuredPage = 1,
  featuredLimit = 10,
  enabled = true,
}: UseAvailableEventsServiceParams = {}) {
  const isPublished = mapCategoryToIsPublished(category);
  const status = mapLifecycleToStatuses(statusFilter);

  const availableQuery = useGetAvailableEvents({
    page,
    limit,
    search,
    sort: sorter,
    status,
    isPublished,
    period: periodFilter,
    updatedPeriod: updatedFilter,
    savedOnly,
    enabled,
  });

  const featuredQuery = useGetFeaturedEvents({
    page: featuredPage,
    limit: featuredLimit,
    enabled,
  });

  return {
    events: availableQuery.data?.data ?? [],
    total: availableQuery.data?.total ?? 0,
    counts: availableQuery.data?.meta?.counts as AvailableEventsCounts | undefined,
    currentPage: availableQuery.data?.page ?? page,
    currentLimit: availableQuery.data?.limit ?? limit,
    hasMore: availableQuery.data?.hasMore ?? false,

    isEventsLoading: availableQuery.isLoading,
    isEventsFetching: availableQuery.isFetching,
    isEventsError: availableQuery.isError,
    eventsError: availableQuery.error,
    refetchEvents: availableQuery.refetch,

    featuredEvents: featuredQuery.data?.data ?? [],
    featuredTotal: featuredQuery.data?.total ?? 0,

    isFeaturedLoading: featuredQuery.isLoading,
    isFeaturedFetching: featuredQuery.isFetching,
    isFeaturedError: featuredQuery.isError,
    featuredError: featuredQuery.error,
    refetchFeatured: featuredQuery.refetch,

    availableQuery,
    featuredQuery,
  };
}