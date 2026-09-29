import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

export interface ArchiveEventFormVars {
  eventId: string;
  formId: string;
}

// POST events/:eventId/forms/:id/archive — backend exige status "published".
export function useArchiveEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditFormItem, ArchiveEventFormVars>({
    requestConfig: ({ eventId, formId }) => ({
      endpoint: FORM_ENDPOINTS.ARCHIVE(eventId, formId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId, formId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms", formId] });
    },
  });
}

export default useArchiveEventForm;
