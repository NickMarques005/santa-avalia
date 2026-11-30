import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { ClaimEvaluationResult } from "@/features/evaluations/types/open-assignment.types";
import { liveEventKey } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";
import { EVALUATIONS_OVERVIEW_KEY, MY_EVALUATIONS_KEY, eventEvaluationsKey, openAssignmentsKey } from "./evaluationQueryKeys";

export interface ClaimEvaluationVars {
  eventId: string;
  formAssignmentId: string;
}

// Cria a PRÓPRIA avaliação de um vínculo aberto. Idempotente no servidor (repetir devolve a existente), então um
// retry automático não duplica — mas os 403/409 são regra de negócio (lotado, evento fora de andamento) e não mudam
// sozinhos, por isso sem retry.
export function useClaimEvaluation() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<ClaimEvaluationResult>, DefaultRequestError, ClaimEvaluationVars>({
    requestConfig: ({ eventId, formAssignmentId }) => ({
      endpoint: EVALUATION_ENDPOINTS.CLAIM_OPEN_ASSIGNMENT(eventId, formAssignmentId),
      method: "POST",
    }),
    retry: false,
    onSuccess: (_response, { eventId }) => {
      void queryClient.invalidateQueries({ queryKey: [...openAssignmentsKey(eventId)] });
      void queryClient.invalidateQueries({ queryKey: [...MY_EVALUATIONS_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...EVALUATIONS_OVERVIEW_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
      void queryClient.invalidateQueries({ queryKey: [...liveEventKey(eventId)] });
    },
  });
}
