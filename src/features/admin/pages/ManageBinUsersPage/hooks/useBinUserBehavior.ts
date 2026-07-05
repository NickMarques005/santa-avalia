import { useAdminUsersBinService } from "@/shared/hooks/api/admin/usersBin/useAdminUsersBinService";
import { useBinUserFilters } from "./useBinUserFilters";
import { useBinUserPagination } from "./useBinUserPagination";

export const useBinUserBehavior = () => {
  const filters = useBinUserFilters();

  const { paginationModel, handlePaginationModelChange } = useBinUserPagination({
    resetDeps: [filters.debouncedSearch],
  });

  const service = useAdminUsersBinService({
    search: filters.debouncedSearch || undefined,
    page:   paginationModel.page + 1,
    limit:  paginationModel.pageSize,
  });

  return {
    // Dados
    filteredUsers: service.users,
    totalUsers:    service.total,

    // Filtros
    searchQuery:    filters.searchQuery,
    setSearchQuery: filters.setSearchQuery,

    // Paginação
    paginationModel,
    handlePaginationModelChange,

    // Loading
    isListLoading:  service.isListLoading,
    isListFetching: service.isListFetching,

    // Actions (repassadas para useBinUserManagementActions)
    restoreUser:         service.restoreUser,
    restoreMany:         service.restoreMany,
    restoreAll:          service.restoreAll,
    permanentDelete:     service.permanentDelete,
    permanentDeleteMany: service.permanentDeleteMany,
    emptyBin:            service.emptyBin,

    // Loading states
    isRestoringAll:          service.isRestoringAll,
    isPermanentDeletingMany: service.isPermanentDeletingMany,
    isEmptyingBin:           service.isEmptyingBin,
  } as const;
};

export default useBinUserBehavior;