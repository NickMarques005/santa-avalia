import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteOrphanedEventSessionVars {
  eventId: string;
  sessionId: string;
}

// DELETE events/:eventId/sessions/:id — único caso em que delete direto de
// EventSession é permitido pelo RDN: sessões com orphaned === true (a data
// que as originou deixou de existir na expansão atual do EventPeriod). A UI
// que chama este hook deve garantir que a sessão é órfã antes de oferecer
// a ação — o backend também deve rejeitar caso contrário.
export function useDeleteOrphanedEventSession() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteOrphanedEventSessionVars>({
    requestConfig: ({ eventId, sessionId }) => ({
      endpoint: EVENT_SESSION_ENDPOINTS.DELETE(eventId, sessionId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
    },
  });
}

export default useDeleteOrphanedEventSession;
