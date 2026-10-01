import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface ExtendEventVars {
  id: string;
  // ISO 8601 com offset; precisa ser posterior ao fim atual (prorrogar nunca encurta).
  newEndAt: string;
  // Obrigatório (3–500 caracteres) — vai para o histórico e para o aviso aos participantes.
  reason: string;
}

// Estende o fim do evento (só prorroga; não mexe em sessões); `data` = evento atualizado.
type Data = Response<AcademicEvent>;

export default function useExtendEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, ExtendEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, ExtendEventVars> {
  return useRequestMutation<Data, DefaultRequestError, ExtendEventVars>({
    requestConfig: ({ id, newEndAt, reason }) => ({
      endpoint: EVENT_ENDPOINTS.EXTEND_EVENT(id),
      method: "POST",
      data: { newEndAt, reason },
    }),
    // Transição de estado, não idempotente do ponto de vista do usuário (409 na 2ª chamada): sem retry automático.
    retry: false,
    ...options,
  });
}
