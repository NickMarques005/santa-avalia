import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect } from "react";
import { usePagination } from "@/shared/hooks/pagination/usePagination";
import { useAdminReportManagementService } from "@/features/admin/hooks/useAdminReportManagementService";
import { useAdminReportFilters } from "./useAdminReportFilters";

export const PAGE_SIZE = GRID_PAGE_SIZE;

export const useAdminReportBehavior = () => {
  const filters = useAdminReportFilters();
  const { queryParams } = filters;

  const paginationControls = usePagination({ pageSize: PAGE_SIZE });

  const service = useAdminReportManagementService({
    ...queryParams,
    page: paginationControls.currentPage,
    limit: PAGE_SIZE,
  });

  const { setTotalItems } = paginationControls;
  useEffect(() => {
    setTotalItems(service.total);
  }, [service.total, setTotalItems]);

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
    removeManyReports: service.removeManyReports,
    revokeManyShares: service.revokeManyShares,
  } as const;
};

export default useAdminReportBehavior;
