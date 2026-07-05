import { useMemo } from "react";
import { useAdminUserPagination } from "@/features/admin/pages/ManageUsersPage/hooks/useAdminUserPagination";
import { useRequestFilters } from "./useRequestFilters";
import { useRequestManagementService } from "@/shared/hooks/api/admin/requests/useRequestManagementService";
import { useCommittedValue } from "@/shared/hooks/sync/useCommittedValue";
import { InvitationFilterType } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { RequestType } from "@/shared/types/features/request/request.types";

const PAGINATION_SIZE = 20;

const FILTER_TO_TYPE: Partial<Record<InvitationFilterType, RequestType>> = {
  account_validation: "account_validation",
  account_reactivation: "account_reactivation",
  role_change: "role_change",
  event_access: "event_access",
  project_evaluation: "project_evaluation",
};

export function useRequestsBehavior() {
  const filters = useRequestFilters();

  const { paginationModel, handlePaginationModelChange } =
    useAdminUserPagination({
      initialPageSize: PAGINATION_SIZE,
      resetDeps: [
        filters.debouncedSearch,
        filters.filterBy,
        filters.statusFilter,
        filters.sortBy,
      ],
    });

  const activeService = useRequestManagementService({
    statusFilter: filters.statusFilter,
    type: FILTER_TO_TYPE[filters.filterBy],
    sort: filters.sortBy,
    search: filters.debouncedSearch || undefined,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    enabled: true,
  });

  const committedStatusFilter = useCommittedValue(
    filters.statusFilter,
    activeService.isFetching,
  );

  const stats = useMemo(
    () => ({
      total: activeService.meta?.total ?? 0,
      pending: activeService.requests.filter((r) => r.status === "pending")
        .length,
      urgent: activeService.requests.filter((r) => r.priority === "urgent")
        .length,
    }),
    [activeService.requests, activeService.meta],
  );

  return {
    requests: activeService.requests,
    stats,
    meta: activeService.meta,
    searchQuery: filters.searchQuery,
    setSearchQuery: filters.setSearchQuery,
    filterBy: filters.filterBy,
    setFilterBy: filters.setFilterBy,
    sortBy: filters.sortBy,
    setSortBy: filters.setSortBy,
    statusFilter: filters.statusFilter,
    setStatusFilter: filters.setStatusFilter,
    committedStatusFilter,
    paginationModel,
    handlePaginationModelChange,
    isLoading: activeService.isLoading,
    isFetching: activeService.isFetching,
    isFilterActive:
      filters.searchQuery.length > 0 || filters.filterBy !== "all",
    // Individual
    approveRequest: activeService.approveRequest,
    rejectRequest: activeService.rejectRequest,
    deleteRequest: activeService.deleteRequest,
    isApproving: activeService.isApproving,
    isRejecting: activeService.isRejecting,
    isDeleting: activeService.isDeleting,
    // Batch
    approveManyRequests: activeService.approveManyRequests,
    deleteManyRequests: activeService.deleteManyRequests,
    isApprovingMany: activeService.isApprovingMany,
    isDeletingMany: activeService.isDeletingMany,
    refetch: activeService.refetch,
  } as const;
}
