import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchLiveEventProjectSessions,
  fetchLiveEventProjectUnassignedEvaluations,
} from "@/features/events/mocks/live";
import { computeOccurrenceTemporalState } from "@/features/events/helpers/live/occurrenceTemporalState";

// Sessões do projeto em ordem cronológica (não "mais perto de agora" como
// useOccurrenceGrouping) — aqui é uma agenda do projeto, não o dashboard live.
// Só recalcula o temporalState pra não ficar parado no instante do fetch.
// unassignedGroup (sessionMode "free") fica à parte de `groups` pelo mesmo
// motivo de useLiveEventEvaluationGroups — não é uma sessão real do projeto.
export function useLiveEventProjectSessions(eventId?: string, projectId?: string, now: Date = new Date()) {
  const query = useQuery({
    queryKey: ["events", "live", eventId, "projects", projectId, "sessions"],
    queryFn: () => fetchLiveEventProjectSessions(eventId as string, projectId as string),
    enabled: !!eventId && !!projectId,
  });

  const unassignedQuery = useQuery({
    queryKey: ["events", "live", eventId, "projects", projectId, "sessions-unassigned"],
    queryFn: () => fetchLiveEventProjectUnassignedEvaluations(eventId as string, projectId as string),
    enabled: !!eventId && !!projectId,
  });

  const groups = useMemo(
    () =>
      (query.data ?? []).map((group) => ({
        ...group,
        temporalState: computeOccurrenceTemporalState(group.occurrence, now),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query.data, now.getTime()],
  );

  return {
    groups,
    unassignedGroup: unassignedQuery.data ?? null,
    isLoading: query.isLoading,
  };
}
