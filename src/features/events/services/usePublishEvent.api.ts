import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";
import type {
  EventPublishSchedule,
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";

export interface PublishEventVars {
  id: string;
}

// `data` = evento atualizado (mesmo envelope de archive/unarchive); `meta` = agenda criada + avisos
// não bloqueantes. Pendências (422) chegam como `DefaultRequestError` com `code: "EVENT_NOT_READY"`
// e a prontidão completa em `error.data`.
export interface PublishEventMeta {
  schedule: EventPublishSchedule;
  warnings: EventReadinessIssue[];
}

type Data = Response<AcademicEvent, PublishEventMeta>;

export default function usePublishEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, PublishEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, PublishEventVars> {
  return useRequestMutation<Data, DefaultRequestError, PublishEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.PUBLISH_EVENT(id),
      method: "POST",
    }),
    // Publicar não é idempotente do ponto de vista do usuário (409 na 2ª chamada): sem retry automático.
    retry: false,
    ...options,
  });
}
