import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";
import { useInvalidatePresentation, usePatchPresentationTimer } from "@/features/presentations/services/presentation.api";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { presentationToastService } from "@/resources/toast/presentationToastService";
import type {
  PresentationChangedSocketPayload as ChangedPayload,
  PresentationTimerSocketPayload as TimerPayload,
} from "@/app/contexts/global/app/realtime/SocketContext/types";

/**
 * Room `presentation:{id}`: cronômetros das avaliações (gravados direto nos caches das listas e do detalhe) e mudanças de vez/início/
 * encerramento (relê a apresentação). Na tela de avaliar, `evaluationId` faz o bundle reler também — a vez liberada
 * destrava a avaliação na hora. Re-inscreve ao reconectar (mesmo padrão de `useReportSocketStatus`).
 */
export function usePresentationRealtime(presentationId: string | null | undefined, evaluationId?: string) {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const patchTimer = usePatchPresentationTimer();
  const invalidate = useInvalidatePresentation();
  const { user } = useUser();
  const { navigateTo } = useNavigationHelper();
  // Em ref: mudam a cada render e não podem re-assinar a room.
  const userIdRef = useRef(user?.id);
  userIdRef.current = user?.id;
  const navigateRef = useRef(navigateTo);
  navigateRef.current = navigateTo;

  useEffect(() => {
    if (!socket || !presentationId) return;

    const subscribe = () => socket.emit("subscribePresentation", presentationId);
    subscribe();
    socket.on("connect", subscribe);

    const handleTimer = (payload: TimerPayload) => {
      if (payload.presentationId === presentationId) patchTimer(presentationId, payload.evaluationId, payload.timer);
    };
    const handleChanged = (payload: ChangedPayload) => {
      if (payload.presentationId !== presentationId) return;
      invalidate(presentationId);
      if (payload.reason === "cancelled") {
        // Quem cancelou já recebeu a confirmação; os demais são avisados. A avaliação aberta deixou de existir:
        // sai da tela (sem reler o detalhe, que daria 404) e volta para a apresentação.
        if (payload.actorId !== userIdRef.current) {
          presentationToastService.cancelled(presentationId, {
            presentationName: payload.presentationName ?? "Apresentação",
            actorName: payload.actorName,
            wasEvaluating: !!evaluationId,
          });
        }
        if (evaluationId) {
          queryClient.removeQueries({ queryKey: [...evaluationDetailKey(evaluationId)] });
          navigateRef.current(presentationPath(presentationId));
        }
        return;
      }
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
