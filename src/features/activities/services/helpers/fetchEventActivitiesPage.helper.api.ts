import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventActivity } from "@/features/activities/types/activity.types";
import type { EventActivityQuery } from "../activity.dto.types";

interface FetchEventActivitiesPageArgs {
  eventId: string;
  pageParam: number;
  limit: number;
  extraQuery?: Omit<EventActivityQuery, "page" | "limit">;
}

export async function fetchEventActivitiesPage({
  eventId,
  pageParam,
  limit,
  extraQuery,
}: FetchEventActivitiesPageArgs): Promise<PaginatedResult<EventActivity>> {
  const { scope, feed, search, sort, unreadOnly, startDate, endDate } = extraQuery ?? {};

  return fetchPagination<EventActivity>({
    endpoint: ACTIVITY_ENDPOINTS.EVENT_LIST(eventId),
    query: {
      page: pageParam,
      limit,
      scope: scope && scope !== "all" ? scope : undefined,
      feed,
      search: search || undefined,
      sort,
      unreadOnly: unreadOnly || undefined,
      startDate,
      endDate,
    },
  });
}
