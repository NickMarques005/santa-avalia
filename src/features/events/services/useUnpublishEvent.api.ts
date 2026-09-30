import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface UnpublishEventVars {
  id: string;
  // true = POST .../unpublish/emergency-override (organizador/admin) — ignora a guarda de
  // avaliações em andamento/concluídas (409 EVENT_HAS_EVALUATIONS no fluxo normal).
  emergency?: boolean;
}

type Data = Response<AcademicEvent>;

export default function useUnpublishEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UnpublishEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, UnpublishEventVars> {
  return useRequestMutation<Data, DefaultRequestError, UnpublishEventVars>({
    requestConfig: ({ id, emergency }) => ({
      endpoint: emergency
        ? EVENT_ENDPOINTS.UNPUBLISH_EVENT_EMERGENCY(id)
        : EVENT_ENDPOINTS.UNPUBLISH_EVENT(id),
      method: "POST",
    }),
    retry: false,
    ...options,
  });
}
