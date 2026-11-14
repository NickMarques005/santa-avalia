import React, { useEffect, useMemo, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { EvaluationEventSyncContext } from "./EvaluationEventSyncContext";
import type { EvaluationEventSyncProviderProps } from "./types";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useEventRoom } from "@/app/contexts/global/app/realtime/EventRoomContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useGetEvaluationDetail } from "@/features/evaluations/services/useGetEvaluationDetail.api";
import {
  EVALUATIONS_OVERVIEW_KEY,
  MY_EVALUATIONS_KEY,
  evaluationDetailKey,
} from "@/features/evaluations/services/evaluationQueryKeys";
import type { EventLifecycleSubType, EventSocketUpdatePayload } from "@/features/events/types/event.update.types";

// O que a tela de avaliação faz quando o ciclo de vida do evento muda. Todos refazem o bundle (o servidor decide
// `edit`, status e prazo); `leave` ainda tira o usuário da avaliação. O resto (iniciado, publicado, resultados…) não
// muda nada para quem está avaliando.
const LIFECYCLE_EFFECTS: Partial<Record<EventLifecycleSubType, { message: string; leave?: boolean }>> = {
  cancelled: { message: "O evento foi cancelado e as avaliações em aberto foram encerradas.", leave: true },
  deleted: { message: "Este evento foi excluído.", leave: true },
  closed: { message: "O evento foi encerrado. As avaliações não finalizadas foram marcadas como não avaliadas." },
  extended: { message: "O prazo do evento foi estendido." },
  rescheduled: { message: "O período do evento foi reagendado." },
  archived: { message: "O evento foi arquivado." },
  unpublished: { message: "O evento foi despublicado." },
};

/**
 * Faz da tela de avaliação (responder, ver, resultados) parte do evento em andamento: enquanto o evento está
 * `in_progress` o usuário fica na room `event:{id}` — o que o mostra como online no live mesmo fora das telas do
 * evento — e as mudanças de ciclo de vida chegam aqui: cancelamento/exclusão tiram da avaliação, encerramento e
 * prorrogação refazem o bundle (avaliação vira "não avaliada", o timer ganha o novo prazo), sempre com um toast.
 */
export const EvaluationEventSyncProvider: React.FC<EvaluationEventSyncProviderProps> = ({ evaluationId, children }) => {
  const queryClient = useQueryClient();
  const { socket } = useSocket();
  const { joinEventRoom } = useEventRoom();
  const { user } = useUser();
  const { success } = useRequestToast();
  const { navigateToEvaluationsRoot } = useEvaluationNavigation();
  const { data: bundle } = useGetEvaluationDetail(evaluationId);

  const eventId = bundle?.event?.id;
  const formId = bundle?.form?.id;
  const isOnEvent = !!eventId && bundle?.event?.status === "in_progress";

  // Toast/navegação não são memoizados — fora das deps dos efeitos para não reinscrever no socket.
  const latestRef = useRef({ success, navigateToEvaluationsRoot, userId: user?.id });
  useEffect(() => {
    latestRef.current = { success, navigateToEvaluationsRoot, userId: user?.id };
  });

  useEffect(() => {
    if (!isOnEvent || !eventId) return;
    return joinEventRoom(eventId);
  }, [isOnEvent, eventId, joinEventRoom]);

  useEffect(() => {
    if (!socket || !isOnEvent || !eventId || !evaluationId) return;

    const refresh = () => {
      void queryClient.invalidateQueries({ queryKey: [...evaluationDetailKey(evaluationId)] });
      void queryClient.invalidateQueries({ queryKey: [...MY_EVALUATIONS_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...EVALUATIONS_OVERVIEW_KEY] });
    };

    const handleUpdate = (payload: EventSocketUpdatePayload) => {
      // Revisão do formulário publicada: perguntas/pontuação mudaram — refaz o bundle (as respostas locais ficam).
      if (
        payload.kind === "resource" &&
        payload.resourceType === "form" &&
        payload.subType === "form_revised" &&
        payload.resourceId === formId
      ) {
        latestRef.current.success("A organização atualizou o formulário desta avaliação. Suas respostas foram mantidas.");
        refresh();
        return;
      }
      if (payload.kind !== "lifecycle" || payload.eventId !== eventId) return;
      const effect = LIFECYCLE_EFFECTS[payload.subType];
      if (!effect) return;

      const { success, navigateToEvaluationsRoot, userId } = latestRef.current;
      // Quem agiu (em outra aba) já tem a confirmação da própria resposta — avisa só quem foi pego de surpresa,
      // mas quem é tirado da avaliação sempre recebe o porquê.
      if (effect.leave || payload.updatedById !== userId) success(effect.message);

      if (effect.leave) navigateToEvaluationsRoot({ replace: true });
      refresh();
    };

    socket.on("event:update", handleUpdate);
    // eventos emitidos durante uma queda não voltam — refaz o bundle ao reconectar
    socket.io?.on("reconnect", refresh);
    return () => {
      socket.off("event:update", handleUpdate);
      socket.io?.off("reconnect", refresh);
    };
  }, [socket, isOnEvent, eventId, formId, evaluationId, queryClient]);

  const value = useMemo(() => ({ isOnEvent }), [isOnEvent]);

  return <EvaluationEventSyncContext.Provider value={value}>{children}</EvaluationEventSyncContext.Provider>;
};

EvaluationEventSyncProvider.displayName = "EvaluationEventSyncProvider";
