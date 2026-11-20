import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { EvaluationTimer, EvaluationTimerAction } from "@/features/evaluations/types/evaluationTimer.types";
import type { EvaluationDetailResponse } from "./useGetEvaluationDetail.api";
import { evaluationDetailKey } from "./evaluationQueryKeys";

export interface ControlEventEvaluationTimerVars {
  eventId: string;
  evaluationId: string;
  action: EvaluationTimerAction;
}

// Cronômetro da avaliação de EVENTO ("Tempo por avaliação"): iniciar/pausar (avaliador) ou zerar (gestão). O estado
// novo entra no bundle na hora; o socket (`evaluation:updated` + room do evento) leva aos outros. Sem retry: 403/409
// são regra (evento fora de andamento, avaliação encerrada, bloqueada).
export function useControlEventEvaluationTimer() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    Response<{ evaluationId: string; timer: EvaluationTimer | null }>,
    DefaultRequestError,
    ControlEventEvaluationTimerVars
  >({
    requestConfig: ({ eventId, evaluationId, action }) => ({
      endpoint: EVALUATION_ENDPOINTS.EVENT_TIMER(eventId, evaluationId),
      method: "PATCH",
      data: { action },
    }),
    retry: false,
    onSuccess: (response, { evaluationId }) => {
      const timer = response.data?.timer ?? null;
      queryClient.setQueryData<EvaluationDetailResponse>([...evaluationDetailKey(evaluationId)], (old) =>
        old?.data ? { ...old, data: { ...old.data, evaluation: { ...old.data.evaluation, timer } } } : old,
      );
    },
  });
}
