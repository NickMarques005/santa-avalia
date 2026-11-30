import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import { liveEventKey } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";
import { eventEvaluationsKey, openAssignmentsKey } from "./evaluationQueryKeys";

export interface SetOpenAssignmentsClosedVars {
  eventId: string;
  closed: boolean;
  // Sem ids: todos os vínculos abertos elegíveis do evento ("Encerrar vagas abertas").
  formAssignmentIds?: string[];
}

// Encerrar/reabrir as vagas de vínculos abertos: encerrado, ninguém novo pega a avaliação (quem já está segue).
export function useSetOpenAssignmentsClosed() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<{ updated: number }>, DefaultRequestError, SetOpenAssignmentsClosedVars>({
    requestConfig: ({ eventId, closed, formAssignmentIds }) => ({
      endpoint: EVALUATION_ENDPOINTS.OPEN_ASSIGNMENTS_CLOSURE(eventId),
      method: "PATCH",
      data: { closed, formAssignmentIds },
    }),
    retry: false,
    onSuccess: (_response, { eventId }) => {
      void queryClient.invalidateQueries({ queryKey: [...openAssignmentsKey(eventId)] });
      void queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
      void queryClient.invalidateQueries({ queryKey: [...liveEventKey(eventId)] });
    },
  });
}
