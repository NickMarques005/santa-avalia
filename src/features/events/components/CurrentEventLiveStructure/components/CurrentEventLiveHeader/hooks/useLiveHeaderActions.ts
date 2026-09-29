import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { EventLiveData } from "@/features/events/types/event.live.types";

// Handlers das ações do header ao vivo (voltar, configurações, minhas
// avaliações, estender prazo) — compartilhados entre o header desktop e o
// mobile, que só diferem em como desenham os botões.
export function useLiveHeaderActions(event: EventLiveData | null) {
  const { navigateToEventsRoot, navigateToEventLiveSub } = useEventNavigation();

  const goBack = () => navigateToEventsRoot();

  const openSettings = () => {
    if (!event) return;
    navigateToEventLiveSub(event.id, "SETTINGS");
  };

  const openMyEvaluations = () => {
    if (!event) return;
    navigateToEventLiveSub(event.id, "EVALUATIONS_MINE");
  };

  const requestExtendDeadline = () => {
    console.log("[live] extend deadline requested", event?.id);
  };

  return {
    goBack,
    openSettings,
    openMyEvaluations,
    requestExtendDeadline,
    permissions: event?.permissions,
  };
}
