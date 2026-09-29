import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useEventJoinAction } from "@/features/events/hooks/useEventJoinAction";
import useUnarchiveEvent from "@/features/events/services/useUnarchiveEvent.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { AppEventItem } from "@/features/events/types/event.item.types";
import type { EventMenuAction } from "@/features/events/components/_cards/shared/AppEventCardDropdown/types";

// Router state lido por EditEventInfoPage — sinaliza pra abrir o painel de
// edição de informações assim que a rota /info montar (o painel só existe
// dentro da árvore de providers do evento em edição, não dá pra abrir daqui).
export const OPEN_INFO_PANEL_STATE_KEY = "openInfoPanel";

// Lógica de navegação do dropdown de evento (AppEventCardDropdown), usada
// tanto pelo card em grid quanto em lista/lista mobile — evita duplicar o
// switch de ações nos 3 componentes. "join"/"request_participation" só
// aparecem no dropdown quando !isMember (ver AppEventCardDropdown), então só
// os cards de "eventos disponíveis" (onde isMember pode ser false) realmente
// precisam renderizar confirmationProps — os cards de "meus eventos" nunca
// disparam essas ações.
export function useAppEventCardActions() {
  const { navigateToEventView, navigateToEventEditRoot, navigateToEventEditSub } =
    useEventNavigation();
  const { requestJoin, confirmationProps } = useEventJoinAction();
  const qc = useQueryClient();
  const { success: toastSuccess, error: toastError } = useRequestToast();
  const { show: showInfo } = useInfoToast();
  const unarchiveMutation = useUnarchiveEvent();

  const handleEventCardAction = useCallback(
    (action: EventMenuAction, ctx: { event: AppEventItem }) => {
      if (action === "unarchive") {
        const { id } = ctx.event;
        if (!id) return;
        unarchiveMutation.mutate(
          { id },
          {
            onSuccess: () => {
              toastSuccess("Evento desarquivado.");
              qc.invalidateQueries({ queryKey: ["events"], exact: false });
            },
            onError: (err) => {
              if (err instanceof DefaultRequestError && err.status === 409) {
                showInfo("Este evento já não está arquivado.");
                qc.invalidateQueries({ queryKey: ["events"], exact: false });
                return;
              }
              toastError(
                err instanceof Error ? err.message : "Erro ao desarquivar o evento.",
              );
            },
          },
        );
        return;
      }

      if (action === "join" || action === "request_participation") {
        requestJoin({
          eventId: ctx.event.id,
          eventName: ctx.event.name ?? "",
          eventImageUrl: ctx.event.imageUrl,
          isDirect: action === "join",
        });
        return;
      }

      const { id } = ctx.event;
      if (!id) return;

      switch (action) {
        case "view":
          navigateToEventView(id);
          break;
        case "collaborate":
          // "entrar no evento" — raiz do edit event (redireciona pra "geral")
          navigateToEventEditRoot(id);
          break;
        case "edit":
          navigateToEventEditSub(id, "INFO", {
            state: { [OPEN_INFO_PANEL_STATE_KEY]: true },
          });
          break;
        case "manage_resources":
          navigateToEventEditSub(id, "RESOURCES");
          break;
        case "manage_members":
          navigateToEventEditSub(id, "MEMBERS");
          break;
        case "settings":
          navigateToEventEditSub(id, "SETTINGS");
          break;
      }
    },
    [
      navigateToEventView,
      navigateToEventEditRoot,
      navigateToEventEditSub,
      requestJoin,
      unarchiveMutation,
      qc,
      toastSuccess,
      toastError,
      showInfo,
    ],
  );

  return { handleEventCardAction, confirmationProps };
}

export default useAppEventCardActions;
