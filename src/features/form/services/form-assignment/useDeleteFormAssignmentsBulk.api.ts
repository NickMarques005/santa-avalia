import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface DeleteFormAssignmentsBulkResult {
  deletedCount: number;
  deletedIds: string[];
  notFoundIds?: string[];
  // Vínculos de projeto publicado ou com avaliação iniciada/concluída — o backend não remove (mesma trava do delete singular).
  blockedIds?: string[];
}

export interface DeleteFormAssignmentsBulkVars {
  eventId: string;
  assignmentIds: string[];
  // Ids distintos de projeto atingidos pelos assignments removidos — não
  // vão no body, só servem pra invalidar as queryKeys certas. Normalmente é
  // 1 (seção "Formulários vinculados" do Projeto, mesmo projectId pra
  // todos), mas pode ser N (seção "Projetos vinculados" do Formulário, cada
  // assignment aponta pra um projeto diferente).
  affectedProjectIds: string[];
  // Idem pro lado Formulário — só relevante quando a leva parte da tela de
  // detalhe do Form (formId fixo, ver useListFormProjectAssignments.api.ts).
  affectedFormId?: string;
}

// DELETE events/:eventId/form-assignments/batch — 1 deleteMany no backend
// em vez de N DELETE soltos (ver progress/RDN-3L-bulk-unlink-endpoints.md).
// Endpoint ainda não existe no servidor — usado por
// useFormAssignmentActions.handleRemoveMany assim que o backend publicar.
export function useDeleteFormAssignmentsBulk() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    Response<DeleteFormAssignmentsBulkResult>,
    DeleteFormAssignmentsBulkVars
  >({
    requestConfig: ({ eventId, assignmentIds }) => ({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.BULK_DELETE(eventId),
      method: "DELETE",
      data: { assignmentIds },
    }),
    onSuccess: (_data, { eventId, affectedProjectIds, affectedFormId }) => {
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
      if (affectedFormId) {
        queryClient.invalidateQueries({
          queryKey: ["events", eventId, "forms", affectedFormId, "form-assignments"],
        });
      }
    },
  });
}

export default useDeleteFormAssignmentsBulk;
