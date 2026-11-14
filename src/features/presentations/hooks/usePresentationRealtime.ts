import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";
import { useInvalidatePresentation, usePatchPresentationTimer } from "@/features/presentations/services/presentation.api";
import type {
  PresentationChangedSocketPayload as ChangedPayload,
  PresentationTimerSocketPayload as TimerPayload,
} from "@/app/contexts/global/app/realtime/SocketContext/types";

/**
 * Room `presentation:{id}`: cronômetros (gravados direto no cache da lista de projetos) e mudanças de vez/início/
 * encerramento (relê a apresentação). Na tela de avaliar, `evaluationId` faz o bundle reler também — a vez liberada
 * destrava a avaliação na hora. Re-inscreve ao reconectar (mesmo padrão de `useReportSocketStatus`).
 */
export function usePresentationRealtime(presentationId: string | null | undefined, evaluationId?: string) {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const patchTimer = usePatchPresentationTimer();
  const invalidate = useInvalidatePresentation();

  useEffect(() => {
    if (!socket || !presentationId) return;

    const subscribe = () => socket.emit("subscribePresentation", presentationId);
    subscribe();
    socket.on("connect", subscribe);

    const handleTimer = (payload: TimerPayload) => {
      if (payload.presentationId === presentationId) patchTimer(presentationId, payload.projectId, payload.timer);
    };
    const handleChanged = (payload: ChangedPayload) => {
      if (payload.presentationId !== presentationId) return;
      invalidate(presentationId);
      // Avaliação de outra pessoa não mexe na que está aberta aqui (evita recarregar o form de quem responde).
      if (evaluationId && payload.reason !== "evaluation") void queryClient.invalidateQueries({ queryKey: [...evaluationDetailKey(evaluationId)] });
    };

    socket.on("presentation:timer", handleTimer);
    socket.on("presentation:changed", handleChanged);
    return () => {
      socket.off("connect", subscribe);
      socket.off("presentation:timer", handleTimer);
      socket.off("presentation:changed", handleChanged);
      socket.emit("unsubscribePresentation", presentationId);
    };
  }, [socket, presentationId, evaluationId, queryClient, patchTimer, invalidate]);
}
