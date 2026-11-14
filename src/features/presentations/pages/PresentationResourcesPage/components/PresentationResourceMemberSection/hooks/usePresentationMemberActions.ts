import { useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import { usePresentationParticipant } from "@/features/presentations/services/presentation.api";

// Painel de adicionar membros + remoção de um membro (a adição em lote fica no próprio painel).
export const usePresentationMemberActions = (presentationId: string) => {
  const { error } = useRequestToast();
  const [isAddPanelOpen, setAddPanelOpen] = useState(false);
  const participantMutation = usePresentationParticipant();

  const removeMember = async (userId: string) => {
    try {
      await participantMutation.mutateAsync({ presentationId, action: "remove", userId });
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível remover o membro."));
    }
  };

  return {
    isAddPanelOpen,
    openAddPanel: () => setAddPanelOpen(true),
    closeAddPanel: () => setAddPanelOpen(false),
    removeMember,
    isRemoving: participantMutation.isPending,
  };
};
