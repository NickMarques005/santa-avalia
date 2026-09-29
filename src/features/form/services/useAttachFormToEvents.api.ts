import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";
import type { AttachFormToEventsDto } from "@/features/form/types/form.dto.types";

export interface AttachFormToEventsVars {
  formId: string;
  payload: AttachFormToEventsDto;
}

// POST forms/:id/attach-to-events — vincula um form individual a 1+
// eventos de uma vez. Painel "Vincular a Evento(s)" (multi-seleção), RDN-3G
export function useAttachFormToEvents() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormOverviewItem[], AttachFormToEventsVars>({
    requestConfig: ({ formId, payload }) => ({
      endpoint: MY_FORM_ENDPOINTS.ATTACH_TO_EVENTS(formId),
      method: "POST",
      data: payload,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
    },
  });
}

export default useAttachFormToEvents;
