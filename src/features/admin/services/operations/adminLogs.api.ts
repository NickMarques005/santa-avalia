import { keepPreviousData, useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminLogItem, AdminLogSummary, ListAdminLogsQuery } from "@/features/admin/types/adminOperations.types";

export const ADMIN_LOGS_QUERY_KEY = ["admin", "logs"] as const;

export function useListAdminLogs(
  { page = 1, limit = 30, ...filters }: ListAdminLogsQuery = {},
  opts?: { enabled?: boolean; refetchInterval?: number | false },
): UseQueryResult<PaginatedResult<AdminLogItem>, Error> {
  const query = { ...filters, page, limit };
  return useQuery<PaginatedResult<AdminLogItem>, Error>({
    queryKey: [...ADMIN_LOGS_QUERY_KEY, "list", query],
    queryFn: () => fetchPagination<AdminLogItem>({ endpoint: ADMIN_ENDPOINTS.LIST_LOGS, query }),
    placeholderData: keepPreviousData,
    enabled: opts?.enabled ?? true,
    refetchInterval: opts?.refetchInterval ?? false,
    refetchOnWindowFocus: false,
  });
}

export function useGetLogSummary(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<AdminLogSummary>>(
    [...ADMIN_LOGS_QUERY_KEY, "summary"],
    { endpoint: ADMIN_ENDPOINTS.GET_LOG_SUMMARY, method: "GET" },
    { enabled: opts?.enabled ?? true, staleTime: 30_000, refetchOnWindowFocus: false },
  );
}
