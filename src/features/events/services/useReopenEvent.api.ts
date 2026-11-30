import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

// Retira o cancelamento (`cancelled → draft`): apaga avaliações e resultados, mantém a estrutura; `data` = evento atualizado.
type Data = Response<AcademicEvent>;

export default function useReopenEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, { id: string }>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, { id: string }> {
  return useRequestMutation<Data, DefaultRequestError, { id: string }>({
    requestConfig: ({ id }) => ({ endpoint: EVENT_ENDPOINTS.REOPEN_EVENT(id), method: "POST" }),
    retry: false,
    ...options,
  });
}
