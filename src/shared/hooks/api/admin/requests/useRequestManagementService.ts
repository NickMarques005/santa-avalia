import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListAdminRequests } from "@/resources/api/services/admin/requests/useListAdminRequests.api";
import { useApproveRequest } from "@/resources/api/services/admin/requests/useApproveRequest.api";
import { useRejectRequest } from "@/resources/api/services/admin/requests/useRejectRequest.api";
import { useDeleteAdminRequest } from "@/resources/api/services/admin/requests/useDeleteAdminRequest.api";
import { useApproveManyRequests } from "@/resources/api/services/admin/requests/useApproveManyRequests.api";
import { useDeleteManyRequests } from "@/resources/api/services/admin/requests/useDeleteManyRequests.api";
import type { UseListAdminRequestsParams } from "@/shared/types/features/admin/adminRequest.types";
import { extractPaginationMeta } from "@/shared/utils/pagination/extractPaginationMeta";

export function useRequestManagementService({
  type,
  statusFilter,
  priority,
  sort,
  search,
  page = 1,
  limit = 10,
  enabled = true,
}: UseListAdminRequestsParams = {}) {
  const qc = useQueryClient();

  const invalidateList = useCallback(
    () => qc.invalidateQueries({ queryKey: ["admin", "requests", "list"] }),
    [qc],
  );

  const listQuery = useListAdminRequests({
    type,
    statusFilter,
    priority,
    sort,
    search,
    page,
    limit,
    enabled,
  });

  const approveMutation = useApproveRequest({
    onSuccess() {
      invalidateList();
      qc.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const rejectMutation = useRejectRequest({
    onSuccess() {
      invalidateList();
      qc.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const deleteMutation = useDeleteAdminRequest({
    onSuccess() {
      invalidateList();
    },
  });

  const approveManyMutation = useApproveManyRequests({
    onSuccess() {
      invalidateList();
      qc.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const deleteManyMutation = useDeleteManyRequests({
    onSuccess() {
      invalidateList();
    },
  });

  const approveRequest = useCallback(
    (id: string) => approveMutation.mutateAsync(id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const rejectRequest = useCallback(
    (id: string, rejectionReason: string) =>
      rejectMutation.mutateAsync({ id, rejectionReason }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const deleteRequest = useCallback(
    (id: string) => deleteMutation.mutateAsync(id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const approveManyRequests = useCallback(
    (ids: string[]) => approveManyMutation.mutateAsync(ids),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const deleteManyRequests = useCallback(
    (ids: string[]) => deleteManyMutation.mutateAsync(ids),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return {
    requests: listQuery.data?.data ?? [],
    meta: extractPaginationMeta(listQuery.data),
    isLoading: listQuery.isLoading,
    isFetching: listQuery.isFetching,
    refetch: listQuery.refetch,
    // Individual
    approveRequest,
    rejectRequest,
    deleteRequest,
    isApproving: approveMutation.isPending,
    isRejecting: rejectMutation.isPending,
    isDeleting: deleteMutation.isPending,
    approveError: approveMutation.error,
    rejectError: rejectMutation.error,
    deleteError: deleteMutation.error,
    // Batch
    approveManyRequests,
    deleteManyRequests,
    isApprovingMany: approveManyMutation.isPending,
    isDeletingMany: deleteManyMutation.isPending,
    approveManyError: approveManyMutation.error,
    deleteManyError: deleteManyMutation.error,
    // Raw
    listQuery,
    approveMutation,
    rejectMutation,
    deleteMutation,
    approveManyMutation,
    deleteManyMutation,
  };
}
