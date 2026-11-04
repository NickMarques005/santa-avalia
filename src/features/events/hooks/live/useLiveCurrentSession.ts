import { useMemo } from "react";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import { computeLiveSessionOverview } from "@/features/events/helpers/live/computeLiveSessionOverview";
import { useLiveEventEvaluationGroups } from "./useLiveEventEvaluationGroups";

// Sessão em andamento agora (temporalState "active") já com o progresso
// agregado por projeto/vínculo, mais a próxima sessão futura pro estado vazio.
// Reaproveita a query de useLiveEventEvaluationGroups (mesma queryKey → o
// header e a aba Geral compartilham um único fetch).
export function useLiveCurrentSession(eventId?: string) {
  const { groups, isLoading } = useLiveEventEvaluationGroups(eventId);

  return useMemo(() => {
    const activeGroup = groups.find((group) => group.temporalState === "active");
    const nextOccurrence: Occurrence | null =
      groups
        .filter((group) => group.temporalState === "future")
        .map((group) => group.occurrence)
        .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0] ?? null;

    const currentSession: LiveSessionOverview | null = activeGroup ? computeLiveSessionOverview(activeGroup) : null;

    return { currentSession, nextOccurrence, groups, isLoading };
  }, [groups, isLoading]);
}
