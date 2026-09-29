import { useQuery } from "@tanstack/react-query";
import {
  fetchLiveEventDashboardStats,
  fetchLiveEventEvaluationGroups,
  fetchLiveEventUnassignedEvaluations,
} from "@/features/events/mocks/live";
import { useOccurrenceGrouping } from "./useOccurrenceGrouping";

// unassignedGroup fica FORA de `groups` de propósito (sessionMode "free" —
// ver buildUnassignedEvaluationGroup.helper.ts): ele não é uma sessão real,
// então não deve entrar na resolução de "sessão ativa agora" que
// useLiveCurrentSession faz sobre `groups`. Cada tela decide, à parte, se
// renderiza esse bucket.
export function useLiveEventEvaluationGroups(eventId?: string, opts?: { evaluatorId?: string }) {
  const evaluatorId = opts?.evaluatorId;

  const groupsQuery = useQuery({
    queryKey: ["events", "live", eventId, "evaluation-groups", evaluatorId ?? "all"],
    queryFn: () => fetchLiveEventEvaluationGroups(eventId as string, { evaluatorId }),
    enabled: !!eventId,
  });

  const unassignedQuery = useQuery({
    queryKey: ["events", "live", eventId, "evaluation-groups-unassigned", evaluatorId ?? "all"],
    queryFn: () => fetchLiveEventUnassignedEvaluations(eventId as string, { evaluatorId }),
    enabled: !!eventId,
  });

  const dashboardQuery = useQuery({
    queryKey: ["events", "live", eventId, "evaluation-dashboard"],
    queryFn: () => fetchLiveEventDashboardStats(eventId as string),
    enabled: !!eventId && !evaluatorId,
  });

  const groups = useOccurrenceGrouping(groupsQuery.data ?? []);

  return {
    groups,
    unassignedGroup: unassignedQuery.data ?? null,
    dashboard: dashboardQuery.data ?? null,
    isLoading: groupsQuery.isLoading,
  };
}
