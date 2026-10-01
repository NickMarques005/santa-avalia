import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface StartEventVars {
  id: string;
}

// Inicia o evento antes do horário previsto (`upcoming → in_progress`); `data` = evento atualizado.
type Data = Response<AcademicEvent>;

export default function useStartEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, StartEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, StartEventVars> {
  return useRequestMutation<Data, DefaultRequestError, StartEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.START_EVENT(id),
      method: "POST",
    }),
    // Transição de estado, não idempotente do ponto de vista do usuário (409 na 2ª chamada): sem retry automático.
    retry: false,
    ...options,
  });
}
