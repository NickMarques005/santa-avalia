import { useCallback } from "react";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useEventShare } from "@/features/events/hooks/useEventShare";

interface UseCurrentEventActionsParams {
  eventId?: string | null;
  eventName?: string | null;
  eventShortDescription?: string | null;
  eventSlug?: string | null;
  eventIsPublished?: boolean | null;
}

export function useCurrentEventActions({
  eventId,
  eventName,
  eventShortDescription,
  eventSlug,
  eventIsPublished,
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
      slug: eventSlug,
      isPublished: eventIsPublished,
      name: eventName,
      shortDescription: eventShortDescription,
    });
  }, [eventId, eventName, eventShortDescription, eventSlug, eventIsPublished, shareEvent]);

  // Handler para o ActionDropdown do header — duplicate é interceptado antes
  // de chegar aqui (CurrentEventEditHeaderContent/MobileCurrentEventEditHeader
  // chamam useEditEventLifecycle().requestDuplicate diretamente, já que esse
  // contexto só existe dentro da árvore de providers da rota de edição, não
  // aqui em CurrentEventEditStructure — mesma razão de publish/unpublish já
  // serem consumidos direto nesses componentes via useEditEventPublication()).
  const handleHeaderMoreAction = useCallback((value: string) => {
    console.warn("[useCurrentEventActions] ação desconhecida:", value);
  }, []);

  return {
    handleVisualize,
    handleShare,
    handleHeaderMoreAction,
  };
}
