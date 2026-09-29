import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { Activity } from "@/features/activities/types/activity.types";
import type { MyActivityQuery } from "./activity.dto.types";
import { fetchMyActivitiesPage } from "./helpers/fetchMyActivitiesPage.helper.api";

const DEFAULT_LIMIT = 20;

interface UseGetMyActivitiesArgs extends MyActivityQuery {
  enabled?: boolean;
}

// GET /activities/mine — união EventActivity+UserActivity+AppActivity,
// paginação real no backend (agregação $unionWith+$facet).
export function useGetMyActivities({
  page = 1,
  limit = DEFAULT_LIMIT,
  enabled = true,
  scope,
  search,
  sort,
  unreadOnly,
  startDate,
  endDate,
}: UseGetMyActivitiesArgs = {}) {
  const key = [
    "activities",
    "mine",
    page,
    limit,
    scope ?? null,
    search ?? null,
    sort ?? null,
    unreadOnly ?? null,
    startDate ?? null,
    endDate ?? null,
  ] as const;

  return useQuery<PaginatedResult<Activity>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchMyActivitiesPage({
        pageParam: page,
        limit,
        extraQuery: { scope, search, sort, unreadOnly, startDate, endDate },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetMyActivities;
