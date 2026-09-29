import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EventActivity } from "@/features/activities/types/activity.types";
import type { EventActivityQuery } from "./activity.dto.types";
import { fetchEventActivitiesPage } from "./helpers/fetchEventActivitiesPage.helper.api";

const DEFAULT_LIMIT = 20;

interface UseGetEventActivitiesArgs extends EventActivityQuery {
  eventId: string;
  enabled?: boolean;
}

// GET /events/:eventId/activities — só EventActivity, 1 evento.
export function useGetEventActivities({
  eventId,
  page = 1,
  limit = DEFAULT_LIMIT,
  enabled = true,
  scope,
  search,
  sort,
  unreadOnly,
  startDate,
  endDate,
}: UseGetEventActivitiesArgs) {
  const key = [
    "activities",
    "event",
    eventId,
    page,
    limit,
    scope ?? null,
    search ?? null,
    sort ?? null,
    unreadOnly ?? null,
    startDate ?? null,
    endDate ?? null,
  ] as const;

  return useQuery<PaginatedResult<EventActivity>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchEventActivitiesPage({
        eventId,
        pageParam: page,
        limit,
        extraQuery: { scope, search, sort, unreadOnly, startDate, endDate },
      }),
    placeholderData: keepPreviousData,
    enabled: enabled && Boolean(eventId),
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetEventActivities;
