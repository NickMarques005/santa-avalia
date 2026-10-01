import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { LiveActiveEvaluation } from "@/features/events/types/event.live.overview.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export type LiveActiveEvaluationsQueryData = Response<LiveActiveEvaluation[]>;

export const liveActiveEvaluationsKey = (eventId: string, limit?: number) =>
  [...liveEventKey(eventId), "active-evaluations", limit ?? "all"] as const;

export interface UseGetLiveActiveEvaluationsParams {
  eventId: string | null | undefined;
  limit?: number;
  enabled?: boolean;
}

// Avaliações `in_progress` agora, já com nomes (`GET events/:id/live/active-evaluations`). Online/ausente NÃO
// vem daqui — é derivado da presença.
export function useGetLiveActiveEvaluations({
  eventId,
  limit,
  enabled = true,
}: UseGetLiveActiveEvaluationsParams): UseQueryResult<LiveActiveEvaluationsQueryData, Error> {
  return useRequestQuery<LiveActiveEvaluationsQueryData>(
    [...liveActiveEvaluationsKey(eventId ?? "", limit)],
    {
      endpoint: EVENT_ENDPOINTS.LIVE_ACTIVE_EVALUATIONS(eventId ?? ""),
      queryParams: { limit },
    },
    { enabled: !!eventId && enabled },
  );
}

export default useGetLiveActiveEvaluations;
