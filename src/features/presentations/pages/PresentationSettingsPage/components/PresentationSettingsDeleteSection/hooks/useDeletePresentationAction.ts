import { useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useDeletePresentation } from "@/features/presentations/services/presentation.api";
import type { Presentation } from "@/features/presentations/types/presentation.types";

// Confirmação + exclusão; ao excluir, volta para a lista de apresentações.
export const useDeletePresentationAction = (presentation: Presentation) => {
  const { success, error } = useRequestToast();
  const { navigateTo } = useNavigationHelper();
  const deleteMutation = useDeletePresentation();
  const [isConfirming, setConfirming] = useState(false);

  const confirmDelete = async () => {
    try {
      await deleteMutation.mutateAsync({ presentationId: presentation.id });
      success(`A apresentação ${presentation.name} foi excluída.`, "Apresentação excluída");
      navigateTo(CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS);
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível excluir a apresentação."));
    }
  };

  return {
    isConfirming,
    requestDelete: () => setConfirming(true),
    cancelDelete: () => setConfirming(false),
    confirmDelete,
    isDeleting: deleteMutation.isPending,
  };
};
