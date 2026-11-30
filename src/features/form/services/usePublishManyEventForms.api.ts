import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface PublishManyEventFormsVars {
  eventId: string;
  formIds: string[];
}

export interface PublishManyEventFormsResult {
  published: string[];
  failed: { id: string; reason: string }[];
}

// POST events/:eventId/forms/publish { ids } — 1 chamada para o lote inteiro; cada formulário passa
// pelas mesmas regras do publish singular no backend (draft + ao menos 1 seção) e falha isolado.
export function usePublishManyEventForms() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<PublishManyEventFormsResult>, PublishManyEventFormsVars>({
    requestConfig: ({ eventId, formIds }) => ({
      endpoint: FORM_ENDPOINTS.PUBLISH_MANY(eventId),
      method: "POST",
      data: { ids: formIds },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      // formStatus vem embutido na listagem de vínculos (usada p/ liberar "Publicar" dos projetos).
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // "Em atenção" dos projetos (form vinculado não publicado) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default usePublishManyEventForms;
