import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  AdminRequest,
  UseListAdminRequestsParams,
} from "@/shared/types/features/admin/adminRequest.types";

export function useListAdminRequests({
  type,
  statusFilter,
  priority,
  sort,
  search,
  page = 1,
  limit = 10,
  enabled = true,
}: UseListAdminRequestsParams = {}): UseQueryResult<
  PaginatedResult<AdminRequest>,
  Error
> {
  const key = [
    "admin",
    "requests",
    "list",
    {
      type: type ?? null,
      statusFilter: statusFilter ?? null,
      priority: priority ?? null,
      sort: sort ?? null,
      search: search ?? null,
      page,
      limit,
    },
  ] as const;

  return useQuery<PaginatedResult<AdminRequest>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<AdminRequest>({
        endpoint: ADMIN_ENDPOINTS.LIST_REQUESTS,
        query: {
          page,
          limit,
          type: type ?? undefined,
          statusFilter: statusFilter ?? undefined,
          priority: priority ?? undefined,
          sort: sort ?? undefined,
          search: search || undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 1,
    retry: 2,
  });
}
