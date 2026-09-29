import { useMemo } from "react";
import { useAdminUserManagementService } from "@/features/admin/hooks/useAdminUserManagementService";
import { useAdminUserFilters } from "./useAdminUserFilters";
import { useAdminUserPagination } from "./useAdminUserPagination";
import { LuCircleCheck, LuCircleX, LuClock, LuGlobe } from "react-icons/lu";

export const useAppUserBehavior = () => {
  const filters = useAdminUserFilters();

  const { paginationModel, handlePaginationModelChange } =
    useAdminUserPagination({
      resetDeps: [
        filters.debouncedSearch,
        filters.selectedCategory,
        filters.emailUnverifiedOnly,
      ],
    });

  const service = useAdminUserManagementService({
    search: filters.debouncedSearch || undefined,
    status: filters.statusFilter,
    isEmailVerified: filters.isEmailVerifiedFilter,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
  });

  const categories = useMemo(
    () => [
      { label: "Todos", value: "all", icon: LuGlobe },
      { label: "Ativos", value: "active", icon: LuCircleCheck },
      { label: "Inativos", value: "inactive", icon: LuCircleX },
      { label: "Pendentes", value: "awaiting_approval", icon: LuClock },
    ],
    [],
  );

  return {
    // Dados
    filteredUsers: service.users,
    totalUsers: service.total,
    // Stats vindos da query dedicada — refletem o sistema completo, não a página atual
    stats: service.stats,
    categories,

    // Filtros
    searchQuery: filters.searchQuery,
    setSearchQuery: filters.setSearchQuery,
    selectedCategory: filters.selectedCategory,
    setSelectedCategory: filters.setSelectedCategory,
    emailUnverifiedOnly: filters.emailUnverifiedOnly,
    toggleEmailUnverifiedOnly: filters.toggleEmailUnverifiedOnly,

    // Paginação
    paginationModel,
    handlePaginationModelChange,

    // Loading
    isListLoading: service.isListLoading,
    isListFetching: service.isListFetching,
    isStatsLoading: service.isStatsLoading,

    // Mutations
    createUser: service.createUser,
    updateUser: service.updateUser,
    removeUser: service.removeUser,
    removeManyUsers: service.removeManyUsers,
    isCreating: service.isCreating,
    isUpdating: service.isUpdating,
    isRemoving: service.isRemoving,
    isRemovingMany: service.isRemovingMany,
  } as const;
};

export default useAppUserBehavior;
