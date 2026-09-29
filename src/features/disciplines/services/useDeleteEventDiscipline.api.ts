import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteEventDisciplineVars {
  eventId: string;
  disciplineId: string;
}

export function useDeleteEventDiscipline() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteEventDisciplineVars>({
    requestConfig: ({ eventId, disciplineId }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.DELETE(eventId, disciplineId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId, disciplineId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
      queryClient.removeQueries({
        queryKey: ["events", eventId, "disciplines", disciplineId],
      });
      // Invalida também a listagem unificada e o resumo da Visão Geral
      // (["events",eventId,"resources"] é prefixo tanto de useListEventResources
      // quanto de useGetResourceOverviewSummary) — sem isso a disciplina excluída
      // continua aparecendo lá até o staleTime de 2min expirar.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "resources"] });
    },
  });
}

export default useDeleteEventDiscipline;
