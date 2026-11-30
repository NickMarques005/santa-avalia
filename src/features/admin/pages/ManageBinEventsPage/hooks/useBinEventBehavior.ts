import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect } from "react";
import { usePagination } from "@/shared/hooks/pagination/usePagination";
import { useAdminEventsBinService } from "@/features/admin/hooks/useAdminEventsBinService";
import { useBinEventFilters } from "./useBinEventFilters";

export const PAGE_SIZE = GRID_PAGE_SIZE;

export const useBinEventBehavior = () => {
  const filters = useBinEventFilters();
  const { searchControls } = filters;

  const paginationControls = usePagination({ pageSize: PAGE_SIZE });

  const service = useAdminEventsBinService({
    search: searchControls.debouncedSearch || undefined,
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
  }, [searchControls.debouncedSearch]);

  return {
    // Filtros
    filters,

    // Dados
    events: service.events,
    totalEvents: service.total,

    // Paginação
    paginationControls,

    // Loading
    isListLoading: service.isListLoading,
    isListFetching: service.isListFetching,

    // Mutations
    restoreEvent: service.restoreEvent,
    restoreMany: service.restoreMany,
    restoreAll: service.restoreAll,
    permanentDelete: service.permanentDelete,
    permanentDeleteMany: service.permanentDeleteMany,
    emptyBin: service.emptyBin,

    isRestoringAll: service.isRestoringAll,
    isPermanentDeletingMany: service.isPermanentDeletingMany,
    isEmptyingBin: service.isEmptyingBin,
  } as const;
};

export default useBinEventBehavior;
