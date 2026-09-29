import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Activity } from "@/features/activities/types/activity.types";
import type { MyActivityQuery } from "../activity.dto.types";

interface FetchMyActivitiesPageArgs {
  pageParam: number;
  limit: number;
  extraQuery?: Omit<MyActivityQuery, "page" | "limit">;
}

export async function fetchMyActivitiesPage({
  pageParam,
  limit,
  extraQuery,
}: FetchMyActivitiesPageArgs): Promise<PaginatedResult<Activity>> {
  const { scope, search, sort, unreadOnly, startDate, endDate } = extraQuery ?? {};

  return fetchPagination<Activity>({
    endpoint: ACTIVITY_ENDPOINTS.MINE,
    query: {
      page: pageParam,
      limit,
      scope: scope && scope !== "all" ? scope : undefined,
      search: search || undefined,
      sort,
      unreadOnly: unreadOnly || undefined,
      startDate,
      endDate,
    },
  });
}
