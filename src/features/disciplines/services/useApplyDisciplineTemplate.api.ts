import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export interface ApplyDisciplineTemplateVars {
  eventId: string;
  templateId: string;
}

// POST events/:eventId/disciplines/apply-template — copia o template como
// snapshot independente (name/description/image/avatarUrl); editar o
// template depois não afeta a disciplina já criada a partir dele.
export function useApplyDisciplineTemplate() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditDisciplineItem, ApplyDisciplineTemplateVars>({
    requestConfig: ({ eventId, templateId }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.APPLY_TEMPLATE(eventId),
      method: "POST",
      data: { templateId },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
    },
  });
}

export default useApplyDisciplineTemplate;
