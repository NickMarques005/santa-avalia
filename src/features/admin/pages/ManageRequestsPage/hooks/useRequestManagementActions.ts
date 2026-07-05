import { useRequestApproveActions } from "./actions/useRequestApproveActions";
import { useRequestRejectActions } from "./actions/useRequestRejectActions";
import { useRequestDeleteActions } from "./actions/useRequestDeleteActions";

interface UseRequestManagementActionsParams {
  // Individual
  approveRequest: (id: string) => Promise<unknown>;
  rejectRequest: (id: string, reason: string) => Promise<unknown>;
  deleteRequest: (id: string) => Promise<unknown>;
  isApproving: boolean;
  isRejecting: boolean;
  isDeleting: boolean;
  // Batch
  approveManyRequests: (ids: string[]) => Promise<unknown>;
  deleteManyRequests: (ids: string[]) => Promise<unknown>;
  isApprovingMany: boolean;
  isDeletingMany: boolean;
  // Callbacks
  onApproved?: (id: string) => void;
  onApprovedMany?: (ids: string[]) => void;
  onRejected?: (id: string, reason: string) => void;
  onDeleted?: (id: string) => void;
  onDeletedMany?: (ids: string[]) => void;
}

export function useRequestManagementActions({
  approveRequest,
  rejectRequest,
  deleteRequest,
  isApproving,
  isRejecting,
  isDeleting,
  approveManyRequests,
  deleteManyRequests,
  isApprovingMany,
  isDeletingMany,
  onApproved,
  onApprovedMany,
  onRejected,
  onDeleted,
  onDeletedMany,
}: UseRequestManagementActionsParams) {
  const approve = useRequestApproveActions({
    approveRequest,
    approveManyRequests,
    isApproving,
    isApprovingMany,
    onApproved,
    onApprovedMany,
  });

  const reject = useRequestRejectActions({
    rejectRequest,
    isRejecting,
    onRejected,
  });

  const remove = useRequestDeleteActions({
    deleteRequest,
    deleteManyRequests,
    isDeleting,
    isDeletingMany,
    onDeleted,
    onDeletedMany,
  });

  return {
    // Approve individual
    approvePanel: approve.approvePanel,
    handleOpenApprove: approve.handleOpenApprove,
    handleConfirmApprove: approve.handleConfirmApprove,
    isApproving: approve.isApproving,
    // Approve batch
    batchApprovePanel: approve.batchApprovePanel,
    approvingIds: approve.approvingIds,
    handleOpenBatchApprove: approve.handleOpenBatchApprove,
    handleConfirmBatchApprove: approve.handleConfirmBatchApprove,
    isApprovingMany: approve.isApprovingMany,

    // Reject
    rejectPanel: reject.rejectPanel,
    handleOpenReject: reject.handleOpenReject,
    rejectForm: reject.rejectForm,
    isRejecting: reject.isRejecting,

    // Delete individual
    deletePanel: remove.deletePanel,
    deletingId: remove.deletingId,
    handleOpenDelete: remove.handleOpenDelete,
    handleConfirmDelete: remove.handleConfirmDelete,
    isDeleting: remove.isDeleting,
    // Delete batch
    batchDeletePanel: remove.batchDeletePanel,
    deletingIds: remove.deletingIds,
    handleOpenBatchDelete: remove.handleOpenBatchDelete,
    handleConfirmBatchDelete: remove.handleConfirmBatchDelete,
    isDeletingMany: remove.isDeletingMany,
  } as const;
}
