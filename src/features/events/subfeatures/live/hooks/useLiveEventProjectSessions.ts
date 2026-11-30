import { useMemo } from "react";
import { useGetLiveProjectSessions } from "@/features/events/subfeatures/live/services";
import { computeOccurrenceTemporalState } from "@/features/events/subfeatures/live/helpers/occurrenceTemporalState";

// Sessões do projeto em ordem cronológica (não "mais perto de agora" como
// useOccurrenceGrouping) — aqui é uma agenda do projeto, não o dashboard live.
// Só recalcula o temporalState pra não ficar parado no instante do fetch.
// unassignedGroup (sessionMode "free") fica à parte de `groups` pelo mesmo
// motivo de useLiveEventEvaluationGroups — não é uma sessão real do projeto.
export function useLiveEventProjectSessions(eventId?: string, projectId?: string, now: Date = new Date()) {
  const query = useGetLiveProjectSessions({ eventId, projectId });
  const rawGroups = query.data?.data?.groups;

  const groups = useMemo(
    () =>
      (rawGroups ?? []).map((group) => ({
        ...group,
        temporalState: computeOccurrenceTemporalState(group.occurrence, now),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rawGroups, now.getTime()],
  );

  return {
    groups,
    unassignedGroup: query.data?.data?.unassigned ?? null,
    isLoading: query.isLoading,
  };
}
