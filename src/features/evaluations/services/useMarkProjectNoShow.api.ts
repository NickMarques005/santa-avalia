import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import { liveEventKey } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";
import { eventEvaluationsKey, openAssignmentsKey } from "./evaluationQueryKeys";

// "Grupo não compareceu" no projeto inteiro: as avaliações pendentes viram no_show e as vagas abertas são encerradas.
export function useMarkProjectNoShow() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    Response<{ updated: number; closedAssignments: number }>,
    DefaultRequestError,
    { eventId: string; projectId: string }
  >({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: EVALUATION_ENDPOINTS.PROJECT_NO_SHOW(eventId, projectId),
      method: "PATCH",
    }),
    retry: false,
    onSuccess: (_response, { eventId }) => {
      void queryClient.invalidateQueries({ queryKey: [...liveEventKey(eventId)] });
      void queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
      void queryClient.invalidateQueries({ queryKey: [...openAssignmentsKey(eventId)] });
    },
  });
}
