import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useApproveRequest } from "@/resources/api/services/admin/requests/useApproveRequest.api";
import { useRejectRequest } from "@/resources/api/services/admin/requests/useRejectRequest.api";
import { useDeleteAdminRequest } from "@/resources/api/services/admin/requests/useDeleteAdminRequest.api";
import { useRequestRejectForm } from "@/features/admin/hooks/useRequestRejectForm";

interface UseRequestDetailActionsParams {
  requestId: string;
  onApproveSuccess?: () => void;
  onRejectSuccess?: () => void;
  onDeleteSuccess?: () => void;
}

export function useRequestDetailActions({
  requestId,
  onApproveSuccess,
  onRejectSuccess,
  onDeleteSuccess,
}: UseRequestDetailActionsParams) {
  const qc = useQueryClient();

  const invalidate = useCallback(() => {
    qc.invalidateQueries({ queryKey: ["admin", "requests", "list"] });
    qc.invalidateQueries({ queryKey: ["admin", "requests", requestId] });
  }, [qc, requestId]);

  const approveMutation = useApproveRequest({
    onSuccess() {
      invalidate();
      onApproveSuccess?.();
    },
  });

  const rejectMutation = useRejectRequest({
    onSuccess() {
      invalidate();
      onRejectSuccess?.();
    },
  });

  const deleteMutation = useDeleteAdminRequest({
    onSuccess() {
      invalidate();
      onDeleteSuccess?.();
    },
  });

  const handleApprove = useCallback(
    () => approveMutation.mutateAsync(requestId),
    [approveMutation, requestId],
  );

  const handleDelete = useCallback(
    () => deleteMutation.mutateAsync(requestId),
    [deleteMutation, requestId],
  );

  const rejectForm = useRequestRejectForm({
    onConfirm: async (reason) => {
      await rejectMutation.mutateAsync({
        id: requestId,
        rejectionReason: reason,
      });
    },
  });

  return {
    handleApprove,
    handleDelete,
    rejectForm,
    isApproving: approveMutation.isPending,
    isRejecting: rejectMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
