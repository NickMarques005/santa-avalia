import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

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
      // formStatus vem embutido na listagem de vínculos (usada p/ liberar "Publicar" dos projetos).
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // "Em atenção" dos projetos (form vinculado não publicado) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default usePublishEventForm;
