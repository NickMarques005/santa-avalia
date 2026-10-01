import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface CancelEventVars {
  id: string;
  // Obrigatório (3–500 caracteres) — vai para o histórico e para o aviso aos participantes.
  reason: string;
}

// Cancela o evento (`draft|upcoming|in_progress → cancelled`) e anula as avaliações abertas; `data` = evento atualizado.
type Data = Response<AcademicEvent>;

export default function useCancelEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, CancelEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, CancelEventVars> {
  return useRequestMutation<Data, DefaultRequestError, CancelEventVars>({
    requestConfig: ({ id, reason }) => ({
      endpoint: EVENT_ENDPOINTS.CANCEL_EVENT(id),
      method: "POST",
      data: { reason },
    }),
    // Transição de estado, não idempotente do ponto de vista do usuário (409 na 2ª chamada): sem retry automático.
    retry: false,
    ...options,
  });
}
