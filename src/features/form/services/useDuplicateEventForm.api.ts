import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface DuplicateEventFormVars {
  eventId: string;
  formId: string;
}

// POST events/:eventId/forms/:id/duplicate — emite socket "form_created"
// (não existe subType "form_duplicated" no backend).
export function useDuplicateEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditFormItem, DuplicateEventFormVars>({
    requestConfig: ({ eventId, formId }) => ({
      endpoint: FORM_ENDPOINTS.DUPLICATE(eventId, formId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
    },
  });
}

export default useDuplicateEventForm;
