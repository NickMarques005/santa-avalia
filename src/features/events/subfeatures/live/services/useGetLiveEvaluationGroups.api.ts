import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export interface LiveEvaluationGroupsData {
  groups: OccurrenceEvaluationGroup[];
  // Bucket dos vínculos sem sessão (sessionMode "free"); null quando não há nenhum.
  unassigned: OccurrenceEvaluationGroup | null;
}

export type LiveEvaluationGroupsQueryData = Response<LiveEvaluationGroupsData>;

export const liveEvaluationGroupsKey = (eventId: string, evaluatorId?: string) =>
  [...liveEventKey(eventId), "evaluation-groups", evaluatorId ?? "all"] as const;

export interface UseGetLiveEvaluationGroupsParams {
  eventId: string | null | undefined;
  // Só avaliações desse avaliador ("Minhas avaliações"). O backend limita quem não gerencia às próprias.
  evaluatorId?: string;
  enabled?: boolean;
}

// Sessão → projeto → vínculo → avaliador (`GET events/:id/live/evaluation-groups`). A avaliação é RESUMO
// (andamento, sem respostas). Status de sessão e disponibilidade são derivados do relógio na leitura.
export function useGetLiveEvaluationGroups({
  eventId,
  evaluatorId,
  enabled = true,
}: UseGetLiveEvaluationGroupsParams): UseQueryResult<LiveEvaluationGroupsQueryData, Error> {
  return useRequestQuery<LiveEvaluationGroupsQueryData>(
    [...liveEvaluationGroupsKey(eventId ?? "", evaluatorId)],
    {
      endpoint: EVENT_ENDPOINTS.LIVE_EVALUATION_GROUPS(eventId ?? ""),
      queryParams: { evaluatorId },
    },
    { enabled: !!eventId && enabled },
  );
}

export default useGetLiveEvaluationGroups;
