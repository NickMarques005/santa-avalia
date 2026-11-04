import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteOrphanedEventSessionVars {
  eventId: string;
  sessionId: string;
  // Sem isto, o backend responde 409 SESSION_HAS_ASSIGNMENTS se a sessão
  // ainda tiver itens designados. Só mandar `true` depois de o usuário
  // confirmar que os itens ficarão sem sessão.
  discardAssignments?: boolean;
}

// DELETE events/:eventId/sessions/:id — único caso em que delete direto de
// EventSession é permitido pelo RDN: sessões com orphaned === true (a data
// que as originou deixou de existir na expansão atual do EventPeriod). A UI
// que chama este hook deve garantir que a sessão é órfã antes de oferecer
// a ação — o backend também rejeita caso contrário.
export function useDeleteOrphanedEventSession() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, Error, DeleteOrphanedEventSessionVars>({
    requestConfig: ({ eventId, sessionId, discardAssignments }) => ({
      endpoint: EVENT_SESSION_ENDPOINTS.DELETE(eventId, sessionId),
      method: "DELETE",
      queryParams: discardAssignments ? { discardAssignments: true } : undefined,
    }),
    // 409/404 não se resolvem repetindo a chamada.
    retry: false,
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      // Remover com discardAssignments desvincula itens → muda currentSessionId.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments", "all"] });
    },
  });
}

export default useDeleteOrphanedEventSession;
