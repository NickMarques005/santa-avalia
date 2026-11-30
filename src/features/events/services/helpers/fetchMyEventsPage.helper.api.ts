import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  MyEventItem,
  MyEventsMeta,
} from "@/features/events/types/event.item.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventStatus } from "@/features/events/types/event.structure.types";

interface FetchMyEventsPageArgs {
  pageParam: number;
  limit: number;
  extraQuery?: {
    username?: string;
    sort?: string;
    status?: EventStatus;
    isPublished?: boolean;
    search?: string;
    updatedFilter?: string;
    lifecycle?: "active" | "archived";
    canEdit?: boolean;
  };
}

export async function fetchMyEventsPage({
  pageParam,
  limit,
  extraQuery,
}: FetchMyEventsPageArgs): Promise<PaginatedResult<MyEventItem, MyEventsMeta>> {
  const { updatedFilter, status, isPublished, ...restExtra } = extraQuery ?? {};

  const query: Record<string, unknown> = {
    scope: "my",
    page: pageParam,
    limit,
    ...restExtra,
    ...(status !== undefined ? { status } : {}),
    ...(isPublished !== undefined ? { isPublished } : {}),
    ...(updatedFilter !== undefined ? { updatedPeriod: updatedFilter } : {}),
  };

  return fetchPagination<MyEventItem, MyEventsMeta>({
    endpoint: EVENT_ENDPOINTS.GET_MY_EVENTS,
    query,
  });
}
