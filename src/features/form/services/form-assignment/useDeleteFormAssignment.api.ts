import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteFormAssignmentVars {
  eventId: string;
  projectId: string; // só pra invalidar a queryKey certa, não vai na URL
  // Idem, pra invalidar a seção "Projetos vinculados" da tela de detalhe do
  // Form — opcional pra não quebrar chamadas existentes.
  formId?: string;
  assignmentId: string;
}

export function useDeleteFormAssignment() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteFormAssignmentVars>({
    requestConfig: ({ eventId, assignmentId }) => ({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.DELETE(eventId, assignmentId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId, projectId, formId }) => {
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "projects", projectId, "form-assignments"],
      });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      // Listagem event-wide de vínculos — base do gate "pode publicar este projeto?".
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // "Em atenção" dos forms (rascunho sem projeto) vem do servidor
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      if (formId) {
        queryClient.invalidateQueries({
          queryKey: ["events", eventId, "forms", formId, "form-assignments"],
        });
      }
    },
  });
}

export default useDeleteFormAssignment;
