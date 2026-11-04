import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  AdminReportItem,
  ListAdminReportsQuery,
} from "@/features/admin/types/adminReport.types";

export interface UseListAdminReportsParams extends ListAdminReportsQuery {
  enabled?: boolean;
}

/**
 * Listagem global de relatórios (admin) com paginação server-side — uma página por vez.
 * O estado dos filtros vive na página; aqui só viram query string (valores vazios não vão).
 */
export function useListAdminReports({
  page = 1,
  limit = 12,
  enabled = true,
  lifecycle,
  sharedOnly,
  ...filters
}: UseListAdminReportsParams = {}): UseQueryResult<
  PaginatedResult<AdminReportItem>,
  Error
> {
  const query = {
    ...filters,
    lifecycle: lifecycle && lifecycle !== "all" ? lifecycle : undefined,
    sharedOnly: sharedOnly ? true : undefined,
    page,
    limit,
  };

  return useQuery<PaginatedResult<AdminReportItem>, Error>({
    queryKey: ["admin", "reports", "list", query],
    queryFn: () =>
      fetchPagination<AdminReportItem>({
        endpoint: ADMIN_ENDPOINTS.LIST_REPORTS,
        query,
      }),
    // Mantém o data da query anterior enquanto a nova página carrega.
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60,
    retry: 2,
  });
}
