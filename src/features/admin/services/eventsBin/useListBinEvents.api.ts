import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { BinEventItem } from "@/features/admin/types/adminEvent.types";

export interface UseListBinEventsParams {
  search?: string;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook para listagem da lixeira com paginação server-side.
 * - Cada mudança de page/limit - nova query (não acumula dados).
 * - keepPreviousData evita flash de estado vazio ao trocar página.
 */
export function useListBinEvents({
  search,
  page = 1,
  limit = 10,
  enabled = true,
}: UseListBinEventsParams = {}): UseQueryResult<
  PaginatedResult<BinEventItem>,
  Error
> {
  const key = [
    "admin",
    "events",
    "bin",
    "list",
    { search: search ?? null, page, limit },
  ] as const;

  return useQuery<PaginatedResult<BinEventItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<BinEventItem>({
        endpoint: ADMIN_ENDPOINTS.LIST_BIN_EVENTS,
        query: {
          page,
          limit,
          search: search ?? undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
