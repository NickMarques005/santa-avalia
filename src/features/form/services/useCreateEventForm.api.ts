import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { CreateEventFormDto } from "@/shared/types/form/form.dto.types";

export interface CreateEventFormVars {
  eventId: string;
  payload: CreateEventFormDto;
}

// POST events/:eventId/forms — cria form tipo "event" em branco (status
// "draft"). theme/settings dependem do backend aceitar esses campos (RDN
// Tarefa 3 Fase B seção 2) — title/description sempre funcionam.
// Backend responde envelopado (`{ data, message, type }`, ver
// `handleSuccess`) — nunca tipar o retorno como `EditFormItem` puro, senão
// `mutateAsync(...).id` vem `undefined` (ver useCreateStandaloneForm.api.ts).
export function useCreateEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<EditFormItem>, CreateEventFormVars>({
    requestConfig: ({ eventId, payload }) => ({
      endpoint: FORM_ENDPOINTS.CREATE(eventId),
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
    },
  });
}

export default useCreateEventForm;
