import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { CreateFormAssignmentsBulkItemDto } from "@/features/form/types/form-assignment.dto.types";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";

export interface CreateFormAssignmentsBulkResult {
  createdCount: number;
  created: FormAssignment[];
  failed: { projectId: string; formId: string; reason: string }[];
}

export interface CreateFormAssignmentsBulkVars {
  eventId: string;
  items: CreateFormAssignmentsBulkItemDto[];
}

// POST events/:eventId/form-assignments/batch — 1 chamada em lote em vez de
// N POST soltos (par de useDeleteFormAssignmentsBulk.api.ts), usado pelo
// floating panel "Adicionar Vinculação" da página /vinculos.
export function useCreateFormAssignmentsBulk() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    Response<CreateFormAssignmentsBulkResult>,
    CreateFormAssignmentsBulkVars
  >({
    requestConfig: ({ eventId, items }) => ({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.BULK_CREATE(eventId),
      method: "POST",
      data: { items },
    }),
    onSuccess: (_data, { eventId, items }) => {
      const affectedProjectIds = Array.from(new Set(items.map((item) => item.projectId)));
      affectedProjectIds.forEach((projectId) => {
        queryClient.invalidateQueries({
          queryKey: ["events", eventId, "projects", projectId, "form-assignments"],
        });
        queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
      });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      // Listagem event-wide de vínculos — base do gate "pode publicar este projeto?".
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // "Em atenção" dos forms (rascunho sem projeto) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      // Seção "Projetos vinculados" das telas de detalhe de cada Form
      // atingido pelo lote (key real é aninhada em forms/:formId, não um
      // "form-assignments" solto no topo).
      const affectedFormIds = Array.from(new Set(items.map((item) => item.formId)));
      affectedFormIds.forEach((formId) => {
        queryClient.invalidateQueries({
          queryKey: ["events", eventId, "forms", formId, "form-assignments"],
        });
      });
    },
  });
}

export default useCreateFormAssignmentsBulk;
