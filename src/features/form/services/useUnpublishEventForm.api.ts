import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface UnpublishEventFormVars {
  eventId: string;
  formId: string;
}

// POST events/:eventId/forms/:id/unpublish — backend bloqueia (409) se o
// form ainda estiver vinculado a um Project já publicado (ver
// unpublishFormService) — erro real de regra de negócio vem via toast (4xx).
export function useUnpublishEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditFormItem, UnpublishEventFormVars>({
    requestConfig: ({ eventId, formId }) => ({
      endpoint: FORM_ENDPOINTS.UNPUBLISH(eventId, formId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId, formId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms", formId] });
      // formStatus vem embutido na listagem de vínculos (gate "pode publicar este projeto?").
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // "Em atenção" dos projetos (form vinculado não publicado) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default useUnpublishEventForm;
