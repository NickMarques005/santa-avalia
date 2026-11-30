import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  PasteSessionPayload,
  PasteSessionResponse,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";

export interface PasteEventSessionVars {
  eventId: string;
  // Sessão de DESTINO (a origem vai em payload.sourceSessionId).
  targetSessionId: string;
  payload: PasteSessionPayload;
}

// POST events/:eventId/sessions/:id/paste — motor único do copiar/colar e do
// sincronizar: cola campos e MOVE designações de uma sessão (origem) para
// outra (destino) e, opcionalmente, remove a origem se for desatualizada. O
// backend lê a origem na hora de colar; ids de designação que já saíram da
// origem são ignorados (ver `movedAssignmentIds` no resultado).
export function usePasteEventSession() {
  const queryClient = useQueryClient();

  return useRequestMutation<PasteSessionResponse, Error, PasteEventSessionVars>({
    requestConfig: ({ eventId, targetSessionId, payload }) => ({
      endpoint: EVENT_SESSION_ENDPOINTS.PASTE(eventId, targetSessionId),
      method: "POST",
      data: payload,
    }),
    // 409/404 não se resolvem repetindo a chamada.
    retry: false,
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments", "all"] });
    },
  });
}

export default usePasteEventSession;
