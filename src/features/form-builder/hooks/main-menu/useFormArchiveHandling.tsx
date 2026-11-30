import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useArchiveMyForm } from "@/features/form/services/useArchiveMyForm.api";
import { useArchiveEventForm } from "@/features/form/services/useArchiveEventForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

// `eventId` presente = form do evento: vai pela rota do evento (canManageResources + evento aberto, e atualiza as
// listas do evento) e volta para a aba de formulários do evento; sem ele, form individual da biblioteca.
export const useFormArchiveHandling = (eventId?: string | null) => {
  const { success, error } = useRequestToast();
  const navigate = useNavigate();
  const { navigateToFormBuilderRoot } = useFormBuilderNavigation();
  const archiveMyMutation = useArchiveMyForm();
  const archiveEventMutation = useArchiveEventForm();

  const executeFormArchival = useCallback(
    async (formId: string) => {
      try {
        if (eventId) {
          await archiveEventMutation.mutateAsync({ eventId, formId });
        } else {
          await archiveMyMutation.mutateAsync({ formId });
        }
        success("O formulário saiu das listagens ativas", "Formulário arquivado com sucesso");
        if (eventId) navigate(getCompleteResourcePath(eventId, "FORMS"));
        else navigateToFormBuilderRoot();
      } catch (e) {
        error(e instanceof Error ? e.message : "Não foi possível arquivar o formulário.");
      }
    },
    [eventId, archiveEventMutation, archiveMyMutation, success, error, navigate, navigateToFormBuilderRoot]
  );

  const cancelFormArchival = useCallback(() => {}, []);

  return {
    executeFormArchival,
    cancelFormArchival,
    isArchiving: archiveMyMutation.isPending || archiveEventMutation.isPending,
  };
};
