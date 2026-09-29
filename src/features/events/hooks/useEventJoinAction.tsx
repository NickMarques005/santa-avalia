import { useCallback } from "react";
import { useCreateEntryRequest } from "@/features/events/services/useCreateEntryRequest.api";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import EventConfirmationVisual from "@/features/events/components/EventConfirmationVisual";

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

  const requestJoin = useCallback(
    ({ eventId, eventName, eventImageUrl, isDirect }: RequestJoinParams) => {
      void confirmAndRun(
        async () => {
          try {
            const response = await createEntryRequest.mutateAsync(eventId);
            success(
              response.data.joined
                ? `Você entrou em ${eventName}`
                : "Sua solicitação está aguardando aprovação dos organizadores",
              response.data.joined ? "Bem-vindo(a) ao evento!" : "Solicitação enviada com sucesso",
            );
            // Entrada imediata (sem aprovação) — já leva o usuário pro
            // editor do evento em que acabou de entrar.
            if (response.data.joined && eventId) {
              navigateToEventEditRoot(eventId);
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
    [confirmAndRun, createEntryRequest, success, error, navigateToEventEditRoot],
  );

  return { requestJoin, confirmationProps };
}

export default useEventJoinAction;
