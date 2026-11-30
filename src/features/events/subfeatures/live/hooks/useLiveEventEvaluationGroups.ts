import { useGetLiveEvaluationGroups, useGetLiveEvent } from "@/features/events/subfeatures/live/services";
import { useOccurrenceGrouping } from "./useOccurrenceGrouping";

// unassignedGroup fica FORA de `groups` de propósito (sessionMode "free" —
// ver `isUnassigned` em event.live.evaluation.types.ts): ele não é uma sessão real,
// então não deve entrar na resolução de "sessão ativa agora" que
// useLiveCurrentSession faz sobre `groups`. Cada tela decide, à parte, se
// renderiza esse bucket.
//
// O painel (`dashboard`) vem da casca do live (mesma query do provider → sem fetch extra) e é mantido
// em dia pelo `event:progress`; só existe na visão geral (com `evaluatorId` é "Minhas avaliações").
export function useLiveEventEvaluationGroups(eventId?: string, opts?: { evaluatorId?: string }) {
  const evaluatorId = opts?.evaluatorId;

  const groupsQuery = useGetLiveEvaluationGroups({ eventId, evaluatorId });
  const liveQuery = useGetLiveEvent({ eventId });

  const groups = useOccurrenceGrouping(groupsQuery.data?.data?.groups ?? []);

  return {
    groups,
    unassignedGroup: groupsQuery.data?.data?.unassigned ?? null,
    dashboard: evaluatorId ? null : (liveQuery.data?.data?.dashboard ?? null),
    isLoading: groupsQuery.isLoading,
  };
}
