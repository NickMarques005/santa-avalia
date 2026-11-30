import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";
import type { UpdateFormAssignmentDto } from "@/features/form/types/form-assignment.dto.types";

export interface UpdateFormAssignmentVars {
  eventId: string;
  projectId: string; // só pra invalidar a queryKey certa, não vai no payload
  // Idem, pra invalidar a seção "Projetos vinculados" da tela de detalhe do
  // Form — opcional pra não quebrar chamadas existentes.
  formId?: string;
  assignmentId: string;
  payload: UpdateFormAssignmentDto;
}

// PATCH events/:eventId/form-assignments/:id — accessMode/relativeWeight/gradedEvaluators. Com o projeto
// publicado o backend só aceita horário, avaliadores e modo (409 em peso relativo ou evento encerrado).
export function useUpdateFormAssignment() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormAssignment, UpdateFormAssignmentVars>({
    requestConfig: ({ eventId, assignmentId, payload }) => ({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.UPDATE(eventId, assignmentId),
      method: "PATCH",
      data: payload,
    }),
    onSuccess: (_data, { eventId, projectId, formId, assignmentId }) => {
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "projects", projectId, "form-assignments"],
      });
      if (formId) {
        queryClient.invalidateQueries({
          queryKey: ["events", eventId, "forms", formId, "form-assignments"],
        });
      }
      // Detalhe dedicado do vínculo (/projetos/vinculos/:id) — refletir
      // accessMode/relativeWeight/avaliadores editados sem precisar recarregar.
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "form-assignments", assignmentId],
      });
      // Listagem event-wide (useListEventFormAssignments, EditProjectFormLinksPage
      // e sidebar de sessões) — a queryKey dela carrega um objeto de filtros na
      // 4ª posição (não o assignmentId), então a invalidação acima não bate nela;
      // sem isso a busca ficava com dado velho depois de salvar o vínculo.
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "form-assignments"],
      });
      // "Em atenção" dos projetos (restrito sem avaliador) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default useUpdateFormAssignment;
