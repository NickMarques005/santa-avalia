import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { EventLiveData } from "@/features/events/types/event.live.types";

// Handlers de navegação do header ao vivo (voltar, configurações, minhas
// avaliações) — compartilhados entre o header desktop e o mobile, que só
// diferem em como desenham os botões. As ações do ciclo de vida (iniciar,
// encerrar, estender, cancelar) vêm de useLiveLifecycle (LiveLifecycleProvider).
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

  return {
    goBack,
    openSettings,
    openMyEvaluations,
    permissions: event?.permissions,
  };
}
