import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { EventLiveData } from "@/features/events/types/event.live.types";

// Handlers de navegação do header ao vivo (voltar, configurações, editar) — compartilhados entre o header desktop e o mobile, que só
// diferem em como desenham os botões. As ações do ciclo de vida (iniciar,
// encerrar, estender, cancelar) vêm de useLiveLifecycle (LiveLifecycleProvider).
export function useLiveHeaderActions(event: EventLiveData | null) {
  const { navigateToEventsRoot, navigateToEventLiveSub, navigateToEventEditRoot } = useEventNavigation();

  const goBack = () => navigateToEventsRoot();

  const openSettings = () => {
    if (!event) return;
    navigateToEventLiveSub(event.id, "SETTINGS");
  };

  // Modo edição do evento (Geral) — recursos, membros, sessões etc.
  const openEdit = () => {
    if (!event) return;
    navigateToEventEditRoot(event.id);
  };

  return {
    goBack,
    openEdit,
    openSettings,
    permissions: event?.permissions,
  };
}
