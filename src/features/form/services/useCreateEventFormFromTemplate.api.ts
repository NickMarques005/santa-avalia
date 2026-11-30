import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { CreateEventFormFromTemplateDto } from "@/shared/types/form/form.dto.types";

export interface CreateEventFormFromTemplateVars {
  eventId: string;
  payload: CreateEventFormFromTemplateDto;
}

// POST events/:eventId/forms/apply-template — copia o template como
// snapshot independente; editar o template depois não afeta o form já criado.
// Backend responde envelopado (`{ data, message, type }`) — nunca tipar o
// retorno como `EditFormItem` puro, senão `mutateAsync(...).id` vem
// `undefined` (ver useCreateStandaloneForm.api.ts).
export function useCreateEventFormFromTemplate() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<EditFormItem>, CreateEventFormFromTemplateVars>({
    requestConfig: ({ eventId, payload }) => ({
      endpoint: FORM_ENDPOINTS.APPLY_TEMPLATE(eventId),
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
    },
  });
}

export default useCreateEventFormFromTemplate;
