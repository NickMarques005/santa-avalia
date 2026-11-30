import { useMemo } from "react";
import type { Occurrence } from "@/shared/types/common/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import { computeLiveSessionOverview } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
import { useLiveEventEvaluationGroups } from "./useLiveEventEvaluationGroups";

// Sessão em andamento agora (temporalState "active") já com o progresso
// agregado por projeto/vínculo, mais a próxima sessão futura pro estado vazio.
// Reaproveita a query de useLiveEventEvaluationGroups (mesma queryKey → o
// header e a aba Geral compartilham um único fetch).
export function useLiveCurrentSession(eventId?: string) {
  const { groups, unassignedGroup, isLoading } = useLiveEventEvaluationGroups(eventId);

  return useMemo(() => {
    const activeGroup = groups.find((group) => group.temporalState === "active");
    const nextOccurrence: Occurrence | null =
      groups
        .filter((group) => group.temporalState === "future")
        .map((group) => group.occurrence)
        .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0] ?? null;

    const currentSession: LiveSessionOverview | null = activeGroup ? computeLiveSessionOverview(activeGroup) : null;

    // Vínculos de horário livre (sem sessão): avaliáveis durante qualquer sessão — o card mostra quando a sessão não tem projetos próprios.
    const freeSession: LiveSessionOverview | null = unassignedGroup?.projects.length
      ? computeLiveSessionOverview(unassignedGroup)
      : null;

    return { currentSession, freeSession, nextOccurrence, groups, isLoading };
  }, [groups, unassignedGroup, isLoading]);
}
