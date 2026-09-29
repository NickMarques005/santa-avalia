import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteEventProjectVars {
  eventId: string;
  projectId: string;
}

export function useDeleteEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteEventProjectVars>({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: PROJECT_ENDPOINTS.DELETE(eventId, projectId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      // Remove também a árvore de detalhe do projeto (inclui, por prefixo,
      // ["events",eventId,"projects",projectId,"form-assignments"/"sessions"]).
      queryClient.removeQueries({ queryKey: ["events", eventId, "projects", projectId] });
      // O delete cascateia no backend pra FormAssignment/ProjectSessionAssignment
      // deste projeto — sem isso, sessões e as listagens de form-assignments
      // (evento e pool "all") continuariam mostrando os vínculos rompidos.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      // Invalida também a listagem unificada e o resumo da Visão Geral
      // (["events",eventId,"resources"] é prefixo tanto de useListEventResources
      // quanto de useGetResourceOverviewSummary) — sem isso o projeto excluído
      // continua aparecendo lá até o staleTime de 2min expirar.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "resources"] });
    },
  });
}

export default useDeleteEventProject;
