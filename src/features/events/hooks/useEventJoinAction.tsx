import { useCallback } from "react";
import { useCreateEntryRequest } from "@/features/events/services/useCreateEntryRequest.api";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import EventConfirmationVisual from "@/features/events/components/EventConfirmationVisual";
import { useKickoffPopupStore } from "@/app/stores/kickoff-popup/kickoffPopup.store";
import { silenceEventProgressToasts } from "@/features/events/helpers/eventProgressToast.helper";

export interface RequestJoinParams {
  eventId: string;
  eventName: string;
  eventImageUrl?: string | null;
  isDirect: boolean;
}

// Compartilhado entre AppEventCardDropdown (menu "Entrar"/"Solicitar
// participação"), o slider de eventos em destaque e o botão "Participar" do
// CurrentEventView — mesma mutation, mesmo painel de confirmação, evita
// duplicar a lógica em cada lugar.
export function useEventJoinAction() {
  const createEntryRequest = useCreateEntryRequest();
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { navigateToEventEditRoot } = useEventNavigation();
  const showKickoff = useKickoffPopupStore((s) => s.show);

  const requestJoin = useCallback(
    ({ eventId, eventName, eventImageUrl, isDirect }: RequestJoinParams) => {
      void confirmAndRun(
        async () => {
          try {
            // Antes do request: o back emite os marcos logo após a entrada e pode chegar antes da resposta.
            if (isDirect) silenceEventProgressToasts(eventId);
            const response = await createEntryRequest.mutateAsync(eventId);
            // Entrada imediata (sem aprovação): popup de início + editor do evento. Com aprovação, só o toast.
            if (response.data.joined) {
              showKickoff({ kind: "event", mode: "joined", id: eventId, name: eventName, imageUrl: eventImageUrl });
              navigateToEventEditRoot(eventId);
            } else {
              success("Sua solicitação está aguardando aprovação dos organizadores", "Solicitação enviada com sucesso");
            }
          } catch (e) {
            error(
              e instanceof Error
                ? e.message
                : "Não foi possível processar sua entrada no evento.",
            );
          }
        },
        {
          title: isDirect ? "Entrar no evento" : "Solicitar participação",
          description: isDirect
            ? `Você vai entrar imediatamente em "${eventName}".`
            : `Sua solicitação será enviada aos organizadores de "${eventName}" para aprovação.`,
          confirmText: isDirect ? "Entrar" : "Solicitar",
          cancelText: "Cancelar",
          // Mantém o painel aberto (com loading no botão) até a mutation
          // terminar, em vez de fechar assim que o usuário clica confirmar.
          keepOpenWhileRunning: true,
          visual: (
            <EventConfirmationVisual imageUrl={eventImageUrl} eventName={eventName} />
          ),
        },
      );
    },
    [confirmAndRun, createEntryRequest, success, error, navigateToEventEditRoot, showKickoff],
  );

  return { requestJoin, confirmationProps };
}

export default useEventJoinAction;
