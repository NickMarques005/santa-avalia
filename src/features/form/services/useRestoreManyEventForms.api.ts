import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface RestoreManyEventFormsVars {
  eventId: string;
  formIds: string[];
}

export interface RestoreManyFormsResult {
  restored: string[];
  failed: { id: string; reason: string }[];
}

// POST events/:eventId/forms/restore { ids } — desarquivar em lote; cada formulário passa pelas regras do
// restore singular no backend (precisa estar arquivado, volta como rascunho) e falha isolado.
export function useRestoreManyEventForms() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<RestoreManyFormsResult>, RestoreManyEventFormsVars>({
    requestConfig: ({ eventId, formIds }) => ({
      endpoint: FORM_ENDPOINTS.RESTORE_MANY(eventId),
      method: "POST",
      data: { ids: formIds },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
    },
  });
}

export default useRestoreManyEventForms;
