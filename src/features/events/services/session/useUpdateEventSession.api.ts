import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import {
  applyOptimisticListPatch,
  rollbackOptimisticListPatch,
  OptimisticListPatchContext,
} from "@/resources/api/optimisticUpdate";
import { useResourceToast } from "@/shared/hooks/toast/useResourceToast";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  EventSession,
  UpdateEventSessionPayload,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";

export interface UpdateEventSessionVars {
  eventId: string;
  sessionId: string;
  payload: UpdateEventSessionPayload;
}

// PATCH events/:eventId/sessions/:id — título/descrição/localização/isVirtual.
// A rota já existe no backend e aceita title/description/location (nullable —
// null explícito limpa o override e volta a herdar do slot); isVirtual ainda
// não é aceito pelo DTO do backend — ver
// progress/RDN-3J-sessions-backend-sync-requests.md.
export function useUpdateEventSession() {
  const queryClient = useQueryClient();
  const { success } = useResourceToast();

  return useRequestMutation<
    EventSession,
    Error,
    UpdateEventSessionVars,
    OptimisticListPatchContext<EventSession>
  >({
    requestConfig: ({ eventId, sessionId, payload }) => ({
      endpoint: EVENT_SESSION_ENDPOINTS.UPDATE(eventId, sessionId),
      method: "PATCH",
      data: payload,
    }),
    onMutate: ({ eventId, sessionId, payload }) =>
      applyOptimisticListPatch<EventSession>({
        queryClient,
        listKey: ["events", eventId, "sessions"],
        itemId: sessionId,
        patch: payload,
      }),
    onError: (_err, _vars, ctx) => rollbackOptimisticListPatch(queryClient, ctx),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      success({ title: "Sessão atualizada", message: "As alterações foram salvas." });
    },
  });
}

export default useUpdateEventSession;
