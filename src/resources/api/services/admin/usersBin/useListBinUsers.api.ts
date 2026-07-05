import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { BinUser } from "@/shared/types/features/admin/adminUser.types";

export interface UseListBinUsersParams {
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
export function useListBinUsers({
  search,
  page = 1,
  limit = 10,
  enabled = true,
}: UseListBinUsersParams = {}): UseQueryResult<
  PaginatedResult<BinUser>,
  Error
> {
  const key = [
    "admin",
    "users",
    "bin",
    "list",
    { search: search ?? null, page, limit },
  ] as const;

  return useQuery<PaginatedResult<BinUser>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<BinUser>({
        endpoint: ADMIN_ENDPOINTS.LIST_BIN_USERS,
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
