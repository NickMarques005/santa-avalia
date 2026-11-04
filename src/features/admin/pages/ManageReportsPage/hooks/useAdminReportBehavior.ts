import { useEffect } from "react";
import { usePagination } from "@/shared/hooks/pagination/usePagination";
import { useAdminReportManagementService } from "@/features/admin/hooks/useAdminReportManagementService";
import { useAdminReportFilters } from "./useAdminReportFilters";

export const PAGE_SIZE = 12;

export const useAdminReportBehavior = () => {
  const filters = useAdminReportFilters();
  const { queryParams } = filters;

  const paginationControls = usePagination({ pageSize: PAGE_SIZE });

  const service = useAdminReportManagementService({
    ...queryParams,
    page: paginationControls.currentPage,
    limit: PAGE_SIZE,
  });

  useEffect(() => {
    paginationControls.setTotalItems(service.total);
  }, [service.total, paginationControls.setTotalItems]);

  // Qualquer mudança de busca/filtro/ordenação volta para a primeira página.
  useEffect(() => {
    paginationControls.resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams]);

  return {
    filters,
    reports: service.reports,
    totalReports: service.total,
    stats: service.stats,
    filterOptions: service.filterOptions,
    paginationControls,
    isListLoading: service.isListLoading,
    isListFetching: service.isListFetching,
    isStatsLoading: service.isStatsLoading,
    removeReport: service.removeReport,
    removeManyReports: service.removeManyReports,
    revokeManyShares: service.revokeManyShares,
    retryReport: service.retryReport,
  } as const;
};

export default useAdminReportBehavior;
