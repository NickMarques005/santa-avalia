import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

export interface PublishEventFormVars {
  eventId: string;
  formId: string;
}

// POST events/:eventId/forms/:id/publish — backend exige status "draft" e
// ao menos 1 seção; erro real de regra de negócio vem via toast (4xx).
export function usePublishEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditFormItem, PublishEventFormVars>({
    requestConfig: ({ eventId, formId }) => ({
      endpoint: FORM_ENDPOINTS.PUBLISH(eventId, formId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId, formId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms", formId] });
    },
  });
}

export default usePublishEventForm;
