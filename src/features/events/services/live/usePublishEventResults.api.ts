import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface PublishEventResultsVars {
  id: string;
}

// Libera os resultados do evento encerrado ao público/participantes (Fase 6); `data` = evento atualizado.
// 409 com `code`: EVENT_NOT_COMPLETED · RESULTS_NOT_FROZEN · RESULTS_ALREADY_PUBLISHED · NO_RESULTS_TO_PUBLISH · EVENT_ARCHIVED.
type Data = Response<AcademicEvent>;

export default function usePublishEventResults(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, PublishEventResultsVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, PublishEventResultsVars> {
  return useRequestMutation<Data, DefaultRequestError, PublishEventResultsVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.PUBLISH_RESULTS(id),
      method: "POST",
    }),
    // Transição de estado (409 na 2ª chamada): sem retry automático.
    retry: false,
    ...options,
  });
}
