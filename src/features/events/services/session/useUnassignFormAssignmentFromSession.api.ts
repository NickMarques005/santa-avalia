import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import {
  applyOptimisticArrayPatch,
  rollbackOptimisticArrayPatch,
  OptimisticArrayPatchContext,
} from "@/resources/api/optimisticUpdate";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface UnassignFormAssignmentFromSessionVars {
  eventId: string;
  sessionId: string;
  formAssignmentId: string;
}

// DELETE events/:eventId/sessions/:id/assignments/:formAssignmentId —
// remove a designação de um único FormAssignment desta sessão, sem
// designar outra no lugar (RDN — ver progress/RDN-3H-event-sessions.md).
export function useUnassignFormAssignmentFromSession() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    void,
    Error,
    UnassignFormAssignmentFromSessionVars,
    OptimisticArrayPatchContext<SessionFormAssignmentItem>
  >({
    requestConfig: ({ eventId, sessionId, formAssignmentId }) => ({
      endpoint: EVENT_SESSION_ENDPOINTS.UNASSIGN(eventId, sessionId, formAssignmentId),
      method: "DELETE",
    }),
    // Ver comentário equivalente em useAssignFormAssignmentsToSession.api.ts
    // — mesmo racional, aqui só zera currentSessionId de 1 item.
    onMutate: async ({ eventId, formAssignmentId }) =>
      applyOptimisticArrayPatch<SessionFormAssignmentItem>({
        queryClient,
        listKey: ["events", eventId, "form-assignments", "all"],
        patchItem: (item) =>
          item.assignmentId === formAssignmentId
            ? { ...item, currentSessionId: null }
            : item,
      }),
    onError: (_err, _vars, ctx) => rollbackOptimisticArrayPatch(queryClient, ctx),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "form-assignments", "all"],
      });
    },
  });
}

export default useUnassignFormAssignmentFromSession;
