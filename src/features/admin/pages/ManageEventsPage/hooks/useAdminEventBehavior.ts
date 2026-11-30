import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect } from "react";
import { usePagination } from "@/shared/hooks/pagination/usePagination";
import { useAdminEventManagementService } from "@/features/admin/hooks/useAdminEventManagementService";
import { useAdminEventFilters } from "./useAdminEventFilters";

export const PAGE_SIZE = GRID_PAGE_SIZE;

export const useAdminEventBehavior = () => {
  const filters = useAdminEventFilters();
  const { searchControls, lifecycleControls, statusQueryValue } = filters;

  const paginationControls = usePagination({ pageSize: PAGE_SIZE });

  const service = useAdminEventManagementService({
    search: searchControls.debouncedSearch || undefined,
    status: statusQueryValue,
    lifecycle: lifecycleControls.selected,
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
  }, [searchControls.debouncedSearch, lifecycleControls.selected, statusQueryValue]);

  return {
    // Filtros
    filters,

    // Dados
    events: service.events,
    totalEvents: service.total,
    stats: service.stats,

    // Paginação
    paginationControls,

    // Loading
    isListLoading: service.isListLoading,
    isListFetching: service.isListFetching,
    isStatsLoading: service.isStatsLoading,

    // Mutations
    archiveEvent: service.archiveEvent,
    unarchiveEvent: service.unarchiveEvent,
    archiveManyEvents: service.archiveManyEvents,
    unarchiveManyEvents: service.unarchiveManyEvents,
    removeEvent: service.removeEvent,
    removeManyEvents: service.removeManyEvents,
    isArchiving: service.isArchiving,
    isUnarchiving: service.isUnarchiving,
    isArchivingMany: service.isArchivingMany,
    isUnarchivingMany: service.isUnarchivingMany,
    isRemoving: service.isRemoving,
    isRemovingMany: service.isRemovingMany,
  } as const;
};

export default useAdminEventBehavior;
