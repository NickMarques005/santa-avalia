import { keepPreviousData } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { HOME_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import type { RecentlyEditedEventItem } from "@/features/events/types/event.item.types";
import type { EventAverageScoreAggregate } from "@/features/events/types/event-average-score.types";
import type { SubmissionTimelineResponse } from "@/features/evaluations/types/evaluation-submission.types";
import type { HomeActiveEvaluations, HomeInsightEventsResponse, HomeInsightsOverview } from "../types/home-insights.types";

// Insights da gestão no Home — globais: somam todos os eventos em que o usuário gerencia avaliações.

const STALE = 1000 * 60;

export function useHomeInsightEvents(enabled = true) {
  return useRequestQuery<Response<HomeInsightEventsResponse>, HomeInsightEventsResponse | undefined>(
    ["home", "insights", "events"],
    { endpoint: HOME_ENDPOINTS.INSIGHT_EVENTS },
    { enabled, staleTime: STALE, select: (res) => res.data },
  );
}

export function useRecentlyEditedEvents() {
  return useRequestQuery<Response<RecentlyEditedEventItem[]>, RecentlyEditedEventItem[]>(
    ["home", "insights", "recently-edited"],
    { endpoint: HOME_ENDPOINTS.RECENTLY_EDITED },
    { staleTime: STALE, select: (res) => res.data ?? [] },
  );
}

export function useActiveEvaluations() {
  return useRequestQuery<Response<HomeActiveEvaluations>, HomeActiveEvaluations | undefined>(
    ["home", "insights", "active-evaluations"],
    { endpoint: HOME_ENDPOINTS.ACTIVE_EVALUATIONS },
    // "No momento": atualiza sozinho enquanto a página está aberta (e troca sozinho entre em andamento/recentes).
    { staleTime: 1000 * 20, refetchInterval: 1000 * 30, select: (res) => res.data },
  );
}

export function useEventAverages(eventIds: string[]) {
  return useRequestQuery<Response<EventAverageScoreAggregate[]>, EventAverageScoreAggregate[]>(
    ["home", "insights", "averages", eventIds],
    { endpoint: HOME_ENDPOINTS.EVENT_AVERAGES, queryParams: { eventIds: eventIds.join(",") } },
    {
      enabled: eventIds.length > 0,
      staleTime: STALE,
      placeholderData: keepPreviousData,
      select: (res) => res.data ?? [],
    },
  );
}

/** Os dois blocos da gestão leem a mesma query (o React Query reaproveita). */
export function useInsightsOverview() {
  return useRequestQuery<Response<HomeInsightsOverview>, HomeInsightsOverview | undefined>(
    ["home", "insights", "overview"],
    { endpoint: HOME_ENDPOINTS.OVERVIEW },
    { staleTime: STALE, select: (res) => res.data },
  );
}

export function useInsightSubmissions(period: TimelinePeriodKey) {
  return useRequestQuery<Response<SubmissionTimelineResponse>, SubmissionTimelineResponse | undefined>(
    ["home", "insights", "submissions", period],
    { endpoint: HOME_ENDPOINTS.SUBMISSIONS, queryParams: { period } },
    { staleTime: STALE, placeholderData: keepPreviousData, select: (res) => res.data },
  );
}
