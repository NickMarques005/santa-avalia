import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface RestoreEventFormVars {
  eventId: string;
  formId: string;
}

// POST events/:eventId/forms/:id/restore — backend exige status "archived"
// e sempre volta pra "draft" (nunca direto pra "published").
export function useRestoreEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditFormItem, RestoreEventFormVars>({
    requestConfig: ({ eventId, formId }) => ({
      endpoint: FORM_ENDPOINTS.RESTORE(eventId, formId),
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

export default useRestoreEventForm;
