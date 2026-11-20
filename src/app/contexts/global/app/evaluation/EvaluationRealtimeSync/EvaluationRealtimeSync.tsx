import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import {
  hasEvaluationStateChanged,
  type EvaluationRealtimePayload,
} from "@/features/evaluations/helpers/evaluationRealtime.helpers";
import { EVALUATIONS_OVERVIEW_KEY, MY_EVALUATIONS_KEY, evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";
import type { EvaluationDetailResponse } from "@/features/evaluations/services/useGetEvaluationDetail.api";

const LIST_REFRESH_WINDOW_MS = 400;

/**
 * Mantém as avaliações do usuário em dia com o servidor via socket (`evaluation:updated`, room pessoal — a mesma
 * das notificações). Sem render. Bloqueio/desbloqueio, reabertura, descarte e nota com a página aberta atualizam o
 * bundle (somente-leitura ↔ editável, via `edit` do servidor) e as listas — sem recarregar e sem reiniciar a tela
 * a cada autosave (o eco do próprio salvamento não muda estado, então é ignorado).
 */
export const EvaluationRealtimeSync = () => {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const listTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!socket) return;

    const handleUpdated = (payload: EvaluationRealtimePayload) => {
      if (!payload?.id) return;

      const detailKey = [...evaluationDetailKey(payload.id)];
      const cached = queryClient.getQueryData<EvaluationDetailResponse>(detailKey);
      if (cached?.data && hasEvaluationStateChanged(cached.data.evaluation, payload)) {
        // O servidor é quem decide `edit` (evento, sessão, bloqueio…): refaz o bundle em vez de remendar à mão.
        void queryClient.invalidateQueries({ queryKey: detailKey });
      } else if (cached?.data && payload.timer !== undefined) {
        // Só o cronômetro mudou (iniciar/pausar, outra aba, parada automática): remenda sem refazer a tela.
        queryClient.setQueryData<EvaluationDetailResponse>(detailKey, {
          ...cached,
          data: { ...cached.data, evaluation: { ...cached.data.evaluation, timer: payload.timer } },
        });
      }

      // Listas: junta a rajada (várias avaliações mudam juntas) numa atualização só.
      if (!listTimerRef.current) {
        listTimerRef.current = setTimeout(() => {
          listTimerRef.current = null;
          void queryClient.invalidateQueries({ queryKey: [...MY_EVALUATIONS_KEY] });
          void queryClient.invalidateQueries({ queryKey: [...EVALUATIONS_OVERVIEW_KEY] });
        }, LIST_REFRESH_WINDOW_MS);
      }
    };

    socket.on("evaluation:updated", handleUpdated);
    return () => {
      socket.off("evaluation:updated", handleUpdated);
      if (listTimerRef.current) {
        clearTimeout(listTimerRef.current);
        listTimerRef.current = null;
      }
    };
  }, [socket, queryClient]);

  return null;
};

EvaluationRealtimeSync.displayName = "EvaluationRealtimeSync";
