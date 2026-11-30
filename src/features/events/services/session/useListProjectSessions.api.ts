import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";

// GET events/:eventId/projects/:projectId/sessions — sessões designadas a
// qualquer FormAssignment deste projeto (um projeto pode ter mais de uma
// agora, cada FormAssignment com sua própria sessão — RDN, seção 3). Não
// usado pela página de Sessões desta leva (que trabalha no nível do
// evento), mas a rota já existe no RDN e o custo de adicionar o hook agora
// é baixo — útil para a página de detalhe de projeto mais adiante.
export function useListProjectSessions(
  eventId: string | null,
  projectId?: string | null,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!projectId;
  const key = useMemo(
    () => ["events", eventId ?? "", "projects", projectId ?? "", "sessions"],
    [eventId, projectId],
  );

  return useRequestQuery<EventSession[]>(
    key,
    {
      endpoint:
        eventId && projectId
          ? EVENT_SESSION_ENDPOINTS.LIST_BY_PROJECT(eventId, projectId)
          : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: EventSession[] }).data ?? [];
        }
        return (raw as EventSession[]) ?? [];
      },
    },
  );
}

export default useListProjectSessions;
