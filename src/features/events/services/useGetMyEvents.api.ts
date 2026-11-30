import { useInfiniteQuery } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  MyEventItem,
  MyEventsMeta,
} from "@/features/events/types/event.item.types";
import { fetchMyEventsPage } from "./helpers/fetchMyEventsPage.helper.api";
import type { EventStatus } from "@/features/events/types/event.structure.types";

const DEFAULT_LIMIT = 10;

interface UseGetMyEventsArgs {
  username?: string;
  limit?: number;
  enabled?: boolean;
  sort?: string;
  status?: EventStatus;
  isPublished?: boolean;
  search?: string;
  updatedFilter?: string;
  lifecycle?: "active" | "archived";
  /** Só eventos que o usuário pode editar (filtro do backend). */
  canEdit?: boolean;
}

export function useGetMyEvents({
  username,
  sort,
  status,
  isPublished,
  search,
  updatedFilter,
  lifecycle,
  canEdit,
  limit = DEFAULT_LIMIT,
  enabled = true,
}: UseGetMyEventsArgs) {
  const key = [
    "events",
    "my",
    username ?? "self",
    limit,
    sort ?? null,
    status ?? null,
    isPublished ?? null,
    search ?? null,
    updatedFilter ?? null,
    lifecycle ?? null,
    canEdit ?? null,
  ] as const;

  return useInfiniteQuery<PaginatedResult<MyEventItem, MyEventsMeta>, Error>({
    queryKey: key,
    queryFn: ({
      pageParam,
    }): Promise<PaginatedResult<MyEventItem, MyEventsMeta>> => {
      const page =
        typeof pageParam === "number" ? pageParam : Number(pageParam) || 1;

      const query = {
        username: username ?? undefined,
        sort: sort ?? undefined,
        status: status ?? undefined,
        isPublished: isPublished ?? undefined,
        search: search || undefined,
        updatedFilter: updatedFilter ?? undefined,
        lifecycle: lifecycle ?? undefined,
        canEdit: canEdit || undefined,
      };

      return fetchMyEventsPage({
        pageParam: page,
        limit,
        extraQuery: query,
      });
    },
    getNextPageParam: (last) => last.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
