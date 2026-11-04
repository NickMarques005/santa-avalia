import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface UnpublishEventResultsVars {
  id: string;
}

// Retira os resultados do público (reversível); `data` = evento atualizado. 409 `RESULTS_NOT_PUBLISHED` se já estavam fechados.
type Data = Response<AcademicEvent>;

export default function useUnpublishEventResults(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UnpublishEventResultsVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, UnpublishEventResultsVars> {
  return useRequestMutation<Data, DefaultRequestError, UnpublishEventResultsVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.UNPUBLISH_RESULTS(id),
      method: "POST",
    }),
    retry: false,
    ...options,
  });
}
