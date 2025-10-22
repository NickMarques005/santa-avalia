import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface FetchEventsPageArgs {
  scope: string;
  pageParam: number;
  limit: number;
  extraQuery?: {
    username?: string;
    sort?: string;
    status?: string | string[];
    [key: string]: any;
  };
}

export async function fetchEventsPage({
  scope,
  pageParam,
  limit,
  extraQuery,
}: FetchEventsPageArgs & {

}
): Promise<PaginatedResult<AcademicEvent>> {
  // parametros do query para "meus eventos"
  const query: Record<string, any> = {
    scope,
    page: pageParam,
    limit,
    ...(extraQuery ?? {}),
  };

  return fetchPagination<AcademicEvent>({
    endpoint: EVENT_ENDPOINTS.GET_EVENTS,
    query,
  });
}
