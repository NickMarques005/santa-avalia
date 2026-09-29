import { useCallback } from "react";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useEventShare } from "@/features/events/hooks/useEventShare";

interface UseCurrentEventActionsParams {
  eventId?: string | null;
  eventName?: string | null;
  eventShortDescription?: string | null;
}

export function useCurrentEventActions({
  eventId,
  eventName,
  eventShortDescription,
}: UseCurrentEventActionsParams) {
  const { navigateToEventView } = useEventNavigation();
  const { shareEvent } = useEventShare();

  const handleVisualize = useCallback(() => {
    if (!eventId) return;
    navigateToEventView(eventId);
  }, [navigateToEventView, eventId]);

  const handleShare = useCallback(() => {
    if (!eventId || !eventName) return;
    void shareEvent({
      id: eventId,
      name: eventName,
      shortDescription: eventShortDescription,
    });
  }, [eventId, eventName, eventShortDescription, shareEvent]);

  const handleExport = useCallback(() => {
    if (!eventId) return;
    // TODO: chamar endpoint de exportação (gera zip/csv e faz download)
    console.log("[useCurrentEventActions] export", { eventId });
  }, [eventId]);

  // Handler para o ActionDropdown do header — duplicate é interceptado antes
  // de chegar aqui (CurrentEventEditHeaderContent/MobileCurrentEventEditHeader
  // chamam useEditEventLifecycle().requestDuplicate diretamente, já que esse
  // contexto só existe dentro da árvore de providers da rota de edição, não
  // aqui em CurrentEventEditStructure — mesma razão de publish/unpublish já
  // serem consumidos direto nesses componentes via useEditEventPublication()).
  const handleHeaderMoreAction = useCallback(
    (value: string) => {
      switch (value) {
        case "export":
          handleExport();
          break;
        default:
          console.warn("[useCurrentEventActions] ação desconhecida:", value);
      }
    },
    [handleExport],
  );

  return {
    handleVisualize,
    handleShare,
    handleExport,
    handleHeaderMoreAction,
  };
}
