import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import type { Response } from "@/shared/types/api/response.types";

export interface SaveDisciplineAsTemplateVars {
  eventId: string;
  disciplineId: string;
}

// POST events/:eventId/disciplines/:id/save-as-template — snapshot
// independente, vira um TemplateDiscipline novo (sempre personal). Backend
// responde envelopado (`{ success, data, message }`) — nunca tipar como
// TemplateDiscipline puro, senão `mutateAsync(...).id` vem `undefined`
// (mesmo cuidado de useDuplicateFormTemplate.api.ts). Precisa do id de
// verdade porque useCreateDisciplineTemplateBehavior encadeia um PATCH de
// metadados/visibilidade em cima do template recém-criado.
export function useSaveDisciplineAsTemplate() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<TemplateDiscipline>, SaveDisciplineAsTemplateVars>({
    requestConfig: ({ eventId, disciplineId }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.SAVE_AS_TEMPLATE(eventId, disciplineId),
      method: "POST",
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
    },
  });
}

export default useSaveDisciplineAsTemplate;
