import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";

// GET events/:eventId/form-assignments/:id/session — sessão de 1 vínculo
// específico. A página de Sessões desta leva não precisa deste hook (usa
// SessionFormAssignmentItem.currentSessionId, já resolvido na listagem
// event-wide de FormAssignments) — existe para telas de detalhe/debug que
// só têm o formAssignmentId em mãos.
export function useGetFormAssignmentSession(
  eventId: string | null,
  formAssignmentId?: string | null,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!formAssignmentId;

  return useRequestQuery<EventSession | null>(
    ["events", eventId ?? "", "form-assignments", formAssignmentId ?? "", "session"],
    {
      endpoint:
        eventId && formAssignmentId
          ? EVENT_SESSION_ENDPOINTS.GET_BY_FORM_ASSIGNMENT(eventId, formAssignmentId)
          : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      // Endpoint responde { success, data: { eventSessionId, session } }
      // (ver getSessionForFormAssignmentService no backend) — sem esse
      // unwrap, `data` aqui era o envelope inteiro (sempre truthy), nunca
      // a EventSession de fato, e `session.startsAt` vinha undefined.
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          const inner = (raw as { data: { session: EventSession | null } | null }).data;
          return inner?.session ?? null;
        }
        return (raw as EventSession | null) ?? null;
      },
    },
  );
}

export default useGetFormAssignmentSession;
