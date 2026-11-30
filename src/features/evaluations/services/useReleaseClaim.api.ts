import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import { liveEventKey } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";
import { EVALUATIONS_OVERVIEW_KEY, MY_EVALUATIONS_KEY, eventEvaluationsKey, openAssignmentsKey } from "./evaluationQueryKeys";
import type { ClaimEvaluationVars } from "./useClaimEvaluation.api";

// Desistir da vaga de um vínculo aberto (DELETE .../claim): apaga a própria avaliação ainda não começada e libera a
// vaga. Sem retry — 409 (já começou a responder) é regra de negócio.
export function useReleaseClaim() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<null>, DefaultRequestError, ClaimEvaluationVars>({
    requestConfig: ({ eventId, formAssignmentId }) => ({
      endpoint: EVALUATION_ENDPOINTS.CLAIM_OPEN_ASSIGNMENT(eventId, formAssignmentId),
      method: "DELETE",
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
