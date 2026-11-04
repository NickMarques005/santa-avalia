import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  BinReportItem,
  ListBinReportsQuery,
} from "@/features/admin/types/adminReport.types";

export interface UseListBinReportsParams extends ListBinReportsQuery {
  enabled?: boolean;
}

export function useListBinReports({
  page = 1,
  limit = 12,
  enabled = true,
  ...filters
}: UseListBinReportsParams = {}): UseQueryResult<
  PaginatedResult<BinReportItem>,
  Error
> {
  const query = { ...filters, page, limit };

  return useQuery<PaginatedResult<BinReportItem>, Error>({
    queryKey: ["admin", "reports", "bin", "list", query],
    queryFn: () =>
      fetchPagination<BinReportItem>({
        endpoint: ADMIN_ENDPOINTS.LIST_BIN_REPORTS,
        query,
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60,
    retry: 2,
  });
}
