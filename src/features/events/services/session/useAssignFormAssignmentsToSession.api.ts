import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import {
  applyOptimisticArrayPatch,
  rollbackOptimisticArrayPatch,
  OptimisticArrayPatchContext,
} from "@/resources/api/optimisticUpdate";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { AssignSessionPayload } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface AssignFormAssignmentsToSessionVars {
  eventId: string;
  sessionId: string;
  formAssignmentIds: string[];
}

// POST events/:eventId/sessions/:id/assign — designa 1+ FormAssignments a
// esta sessão, substituindo atomicamente a designação anterior de cada um
// (regra de exclusividade do RDN — um FormAssignment pertence a no máximo 1
// ProjectSessionAssignment ativo). O atalho "designar projeto inteiro" usa
// esta mesma mutation com todos os formAssignmentIds do projeto de uma vez
// (1 chamada em lote, decisão registrada em
// progress/RDN-3H-event-sessions.md §5) — a UI é responsável por confirmar
// com o usuário antes de chamar quando algum item já está designado a uma
// sessão diferente (useSessionAssignmentActions).
export function useAssignFormAssignmentsToSession() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    void,
    Error,
    AssignFormAssignmentsToSessionVars,
    OptimisticArrayPatchContext<SessionFormAssignmentItem>
  >({
    requestConfig: ({ eventId, sessionId, formAssignmentIds }) => ({
      endpoint: EVENT_SESSION_ENDPOINTS.ASSIGN(eventId, sessionId),
      method: "POST",
      data: { formAssignmentIds } satisfies AssignSessionPayload,
    }),
    // Otimista: o "pool" de form-assignments (useListAllEventFormAssignments)
    // é quem alimenta assignmentsBySession/board — sem isso, mover um item
    // só reflete na tela depois do round-trip completo (mutation +
    // invalidateQueries + refetch), perceptível como ~2s de atraso. Não
    // mexe no cache de "sessions" — assignedProjectIds ali é só referência
    // de backend, a UI nunca lê dele (ver comentário em event-session.types.ts).
    onMutate: async ({ eventId, sessionId, formAssignmentIds }) => {
      const movingIds = new Set(formAssignmentIds);
      return applyOptimisticArrayPatch<SessionFormAssignmentItem>({
        queryClient,
        listKey: ["events", eventId, "form-assignments", "all"],
        patchItem: (item) =>
          movingIds.has(item.assignmentId)
            ? { ...item, currentSessionId: sessionId }
            : item,
      });
    },
    onError: (_err, _vars, ctx) => rollbackOptimisticArrayPatch(queryClient, ctx),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "sessions"] });
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "form-assignments", "all"],
      });
    },
  });
}

export default useAssignFormAssignmentsToSession;
