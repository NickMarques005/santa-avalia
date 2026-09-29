import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteEventFormVars {
  eventId: string;
  formId: string;
}

export function useDeleteEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteEventFormVars>({
    requestConfig: ({ eventId, formId }) => ({
      endpoint: FORM_ENDPOINTS.DELETE(eventId, formId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId, formId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      // Remove também a árvore de detalhe do form (inclui, por prefixo,
      // ["events",eventId,"forms",formId,"form-assignments"]).
      queryClient.removeQueries({ queryKey: ["events", eventId, "forms", formId] });
      // O delete cascateia no backend pra FormAssignment/ProjectSessionAssignment
      // deste form — sem isso, os projetos que estavam vinculados (formIds
      // denormalizado), sessões e as listagens de form-assignments (evento e
      // pool "all") continuariam mostrando os vínculos rompidos.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      // Invalida também a listagem unificada e o resumo da Visão Geral
      // (["events",eventId,"resources"] é prefixo tanto de useListEventResources
      // quanto de useGetResourceOverviewSummary) — sem isso o form excluído
      // continua aparecendo lá até o staleTime de 2min expirar.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "resources"] });
    },
  });
}

export default useDeleteEventForm;
