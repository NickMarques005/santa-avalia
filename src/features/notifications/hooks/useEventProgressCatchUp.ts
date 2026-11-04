import { useEffect } from "react";
import { taskToastService } from "@/resources/toast/taskToastService";
import {
  claimEventProgressToast,
  showEventProgressToast,
  summarizeEventProgress,
} from "@/features/events/helpers/eventProgressToast.helper";
import {
  useGetUnseenEventProgress,
  type EventProgressNotification,
} from "../services/useGetUnseenEventProgress.api";
import { useMarkEventProgressSeen } from "../services/useMarkEventProgressSeen.api";

// Mais que isso vira só sino — evita uma pilha de toasts de quem ficou muito tempo fora.
const MAX_EVENTS_WITH_TOAST = 3;

/**
 * Marcos/fases concluídos enquanto o usuário não estava vendo: mostra o toast ao entrar no app (e ao voltar para a
 * aba) e marca como visto. Um aviso → o toast normal; vários do mesmo evento → um toast-resumo (o detalhe fica no sino).
 */
export const useEventProgressCatchUp = (
  userId: string | undefined,
  onViewEvent: (eventId: string) => void,
  // "O evento começou" não é toast: vira popup, e quem o abre marca como visto ao dispensá-lo.
  onEventStarted: (item: EventProgressNotification) => void,
) => {
  const { data } = useGetUnseenEventProgress(userId);
  const { mutate: markSeen } = useMarkEventProgressSeen();

  useEffect(() => {
    const items = data?.data;
    if (!items?.length) return;

    const byEvent = new Map<string, EventProgressNotification[]>();
    for (const item of items) byEvent.set(item.eventId, [...(byEvent.get(item.eventId) ?? []), item]);

    [...byEvent.entries()].slice(0, MAX_EVENTS_WITH_TOAST).forEach(([eventId, allItems]) => {
      allItems
        .filter((item) => item.kind === "event_started" && claimEventProgressToast(item.eventId, item.progressKey))
        .forEach(onEventStarted);
      const group = allItems.filter((item) => item.kind !== "event_started");
      if (group.length === 0) return;

      // Já mostrados nesta sessão (socket/aviso ao vivo) não repetem; só marcam como vistos.
      const pending = group.filter((item) => claimEventProgressToast(item.eventId, item.progressKey));
      if (pending.length === 1) showEventProgressToast(pending[0], () => onViewEvent(eventId));
      else if (pending.length > 1) {
        taskToastService.progressSummary({
          eventName: pending[0].eventName,
          summary: summarizeEventProgress(pending),
          onViewEvent: () => onViewEvent(eventId),
        });
      }
      markSeen({ eventId, progressKeys: group.map((item) => item.progressKey) });
    });
  }, [data, markSeen, onViewEvent, onEventStarted]);
};
