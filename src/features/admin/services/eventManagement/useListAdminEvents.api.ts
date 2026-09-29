import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { AdminEventItem } from "@/features/events/types/event.item.types";
import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { AdminEventLifecycleFilter } from "@/features/admin/types/adminEvent.types";

export interface UseListAdminEventsParams {
  search?: string;
  status?: EventStatus;
  lifecycle?: AdminEventLifecycleFilter;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook para listagem com paginação server-side.
 * - Cada mudança de page/limit - nova query (não acumula dados).
 * - Retorna uma página por vez
 */
export function useListAdminEvents({
  search,
  status,
  lifecycle,
  page = 1,
  limit = 10,
  enabled = true,
}: UseListAdminEventsParams = {}): UseQueryResult<
  PaginatedResult<AdminEventItem>,
  Error
> {
  const key = [
    "admin",
    "events",
    "list",
    {
      search: search ?? null,
      status: status ?? null,
      lifecycle: lifecycle ?? null,
      page,
      limit,
    },
  ] as const;

  return useQuery<PaginatedResult<AdminEventItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<AdminEventItem>({
        endpoint: ADMIN_ENDPOINTS.LIST_EVENTS,
        query: {
          page,
          limit,
          search: search ?? undefined,
          status: status ?? undefined,
          lifecycle: lifecycle && lifecycle !== "all" ? lifecycle : undefined,
        },
      }),
    // Mantém o data da query anterior enquanto a nova página carrega.
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
