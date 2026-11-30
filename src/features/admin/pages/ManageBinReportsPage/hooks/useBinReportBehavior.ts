import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect } from "react";
import { usePagination } from "@/shared/hooks/pagination/usePagination";
import { useAdminReportsBinService } from "@/features/admin/hooks/useAdminReportsBinService";
import { useBinReportFilters } from "./useBinReportFilters";

export const PAGE_SIZE = GRID_PAGE_SIZE;

export const useBinReportBehavior = () => {
  const filters = useBinReportFilters();

  const paginationControls = usePagination({ pageSize: PAGE_SIZE });

  const service = useAdminReportsBinService({
    ...filters.queryParams,
    page: paginationControls.currentPage,
    limit: PAGE_SIZE,
  });

  const { setTotalItems } = paginationControls;
  useEffect(() => {
    setTotalItems(service.total);
  }, [service.total, setTotalItems]);

  useEffect(() => {
    paginationControls.resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.queryParams]);

  return {
    filters,
    reports: service.reports,
    totalReports: service.total,
    stats: service.stats,
    paginationControls,
    isListLoading: service.isListLoading,
    isListFetching: service.isListFetching,
    isStatsLoading: service.isStatsLoading,
    restoreReport: service.restoreReport,
    restoreMany: service.restoreMany,
    restoreAll: service.restoreAll,
    permanentDelete: service.permanentDelete,
    permanentDeleteMany: service.permanentDeleteMany,
    emptyBin: service.emptyBin,
    isRestoringAll: service.isRestoringAll,
    isPermanentDeleting: service.isPermanentDeleting,
    isPermanentDeletingMany: service.isPermanentDeletingMany,
    isEmptyingBin: service.isEmptyingBin,
  } as const;
};

export default useBinReportBehavior;
