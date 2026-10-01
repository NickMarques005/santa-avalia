import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface CompleteEventVars {
  id: string;
  // Confirma que há avaliações abertas e que elas serão marcadas como não avaliadas. Sem isso, com
  // pendências o servidor responde 409 `EVENT_HAS_PENDING_EVALUATIONS` com o resumo em `error.data`.
  acknowledgePending?: boolean;
}

// Encerra o evento (`in_progress → completed`); `data` = evento atualizado.
type Data = Response<AcademicEvent>;

export default function useCompleteEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, CompleteEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, CompleteEventVars> {
  return useRequestMutation<Data, DefaultRequestError, CompleteEventVars>({
    requestConfig: ({ id, acknowledgePending }) => ({
      endpoint: EVENT_ENDPOINTS.COMPLETE_EVENT(id),
      method: "POST",
      data: { acknowledgePending: acknowledgePending === true },
    }),
    // Transição de estado, não idempotente do ponto de vista do usuário (409 na 2ª chamada): sem retry automático.
    retry: false,
    ...options,
  });
}
