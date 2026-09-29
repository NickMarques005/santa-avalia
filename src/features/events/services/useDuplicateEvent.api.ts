import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { CreateEventResponse } from "@/features/events/services/useCreateNewEvent.api";

export interface DuplicateEventVars {
  id: string;
}

// Resposta mínima (id/name/slug) — igual à criação: o duplicado nasce em
// draft, sem period/members/projects antigos, e a rota de destino busca o
// resto sozinha via GET /events/:id.
type Data = Response<CreateEventResponse>;

export default function useDuplicateEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, DuplicateEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, DuplicateEventVars> {
  return useRequestMutation<Data, DefaultRequestError, DuplicateEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.DUPLICATE_EVENT(id),
      method: "POST",
    }),
    ...options,
  });
}
