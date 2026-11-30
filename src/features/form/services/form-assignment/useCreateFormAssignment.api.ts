import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";
import type { CreateFormAssignmentDto } from "@/features/form/types/form-assignment.dto.types";

export interface CreateFormAssignmentVars {
  eventId: string;
  projectId: string;
  // Só pra invalidar a queryKey "Projetos vinculados" do Form, não vai no
  // payload (já vem em payload.formId) — opcional pra não quebrar chamadas
  // existentes que não precisam dessa invalidação.
  formId?: string;
  payload: CreateFormAssignmentDto;
}

// POST events/:eventId/projects/:projectId/form-assignments — o back recusa (409) se o projeto
// estiver publicado; a UI só esconde a ação antes para não chegar nesse erro.
export function useCreateFormAssignment() {
  const queryClient = useQueryClient();

  return useRequestMutation<FormAssignment, CreateFormAssignmentVars>({
    requestConfig: ({ eventId, projectId, payload }) => ({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.CREATE(eventId, projectId),
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, { eventId, projectId, formId }) => {
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "projects", projectId, "form-assignments"],
      });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
      // Project.formIds muda (sincronizado pelo backend) — invalida a
      // listagem também, usada por outros painéis pra saber o que já
      // está vinculado (AlterFormLinkedProjectsFloatingPanel).
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      // Listagem event-wide de vínculos — base do gate "pode publicar este projeto?".
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // "Em atenção" dos forms (rascunho sem projeto) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      // Seção "Projetos vinculados" da tela de detalhe do Form.
      if (formId) {
        queryClient.invalidateQueries({
          queryKey: ["events", eventId, "forms", formId, "form-assignments"],
        });
      }
    },
  });
}

export default useCreateFormAssignment;
