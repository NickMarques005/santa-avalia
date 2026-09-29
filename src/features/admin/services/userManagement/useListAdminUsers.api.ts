import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  AdminUser,
  AdminUserStatus,
} from "@/features/admin/types/adminUser.types";

export interface UseListAdminUsersParams {
  search?: string;
  status?: AdminUserStatus;
  isEmailVerified?: boolean;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook para listagem com paginação server-side.
 * - Cada mudança de page/limit - nova query (não acumula dados).
 * - Retorna uma página por vez
 */
export function useListAdminUsers({
  search,
  status,
  isEmailVerified,
  page = 1,
  limit = 10,
  enabled = true,
}: UseListAdminUsersParams = {}): UseQueryResult<
  PaginatedResult<AdminUser>,
  Error
> {
  const key = [
    "admin",
    "users",
    "list",
    {
      search: search ?? null,
      status: status ?? null,
      isEmailVerified: isEmailVerified ?? null,
      page,
      limit,
    },
  ] as const;

  return useQuery<PaginatedResult<AdminUser>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<AdminUser>({
        endpoint: ADMIN_ENDPOINTS.LIST_USERS,
        query: {
          page,
          limit,
          search: search ?? undefined,
          status: status ?? undefined,
          isEmailVerified: isEmailVerified ?? undefined,
        },
      }),
    // Mantém o data da query anterior enquanto a nova página carrega.
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
