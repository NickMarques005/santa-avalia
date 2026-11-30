import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { CreateEventFormFromOwnDto } from "@/shared/types/form/form.dto.types";

export interface AttachOwnFormToEventVars {
  eventId: string;
  payload: CreateEventFormFromOwnDto;
}

// POST events/:eventId/forms/from-own — anexa um form individual do próprio
// usuário a este evento. 3ª opção do dropdown de criação em Edit Event
// ("A partir dos meus formulários"), RDN-3G
// Backend responde envelopado (`{ data, message, type }`) — nunca tipar o
// retorno como `EditFormItem` puro, senão `mutateAsync(...).id` vem
// `undefined` (ver useCreateStandaloneForm.api.ts).
export function useAttachOwnFormToEvent() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<EditFormItem>, AttachOwnFormToEventVars>({
    requestConfig: ({ eventId, payload }) => ({
      endpoint: FORM_ENDPOINTS.CREATE_FROM_OWN(eventId),
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useAttachOwnFormToEvent;
