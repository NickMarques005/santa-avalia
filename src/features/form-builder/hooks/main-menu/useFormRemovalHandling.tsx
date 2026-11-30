import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useDeleteMyForm } from "@/features/form/services/useDeleteMyForm.api";
import { useDeleteEventForm } from "@/features/form/services/useDeleteEventForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

// `eventId` presente = form do evento: vai pela rota do evento (canManageResources + evento aberto; o backend desfaz
// os vínculos com projetos) e volta para a aba de formulários do evento; sem ele, form individual da biblioteca.
export const useFormRemovalHandling = (eventId?: string | null) => {
  const { success, error } = useRequestToast();
  const navigate = useNavigate();
  const { navigateToFormBuilderRoot } = useFormBuilderNavigation();
  const deleteMyMutation = useDeleteMyForm();
  const deleteEventMutation = useDeleteEventForm();

  const executeFormRemoval = useCallback(
    async (formId: string) => {
      try {
        if (eventId) {
          await deleteEventMutation.mutateAsync({ eventId, formId });
          success("Ele fica 30 dias na lixeira do evento antes de ser excluído de vez", "Formulário movido para a lixeira");
          navigate(getCompleteResourcePath(eventId, "FORMS"));
        } else {
          await deleteMyMutation.mutateAsync({ formId });
          success("Ele fica 30 dias na lixeira antes de ser excluído de vez", "Formulário movido para a lixeira");
          navigateToFormBuilderRoot();
        }
      } catch (e) {
        error(
          e instanceof Error ? e.message : "Não foi possível mover o formulário para a lixeira."
        );
      }
    },
    [eventId, deleteEventMutation, deleteMyMutation, success, error, navigate, navigateToFormBuilderRoot]
  );

  const cancelFormRemoval = useCallback(() => {}, []);

  return {
    executeFormRemoval,
    cancelFormRemoval,
    isRemoving: deleteMyMutation.isPending || deleteEventMutation.isPending,
  };
};
