import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type {
  EvaluationOverviewBannerResponse,
  EvaluationOverviewChartResponse,
  EvaluationOverviewStatsResponse,
  OverviewPeriod,
} from "@/features/evaluations/types/evaluation.overview.types";
import { evaluationsOverviewKey } from "./evaluationQueryKeys";

const OVERVIEW_QUERY_OPTIONS = {
  staleTime: 1000 * 30,
  retry: 1,
  refetchOnWindowFocus: true,
} as const;

// GET /evaluations/overview/banner — um item por evento em andamento, recém-encerrado (≤ 3 dias) ou prestes a começar
// (≤ 3 dias). Invalidada pelo socket (`evaluation:updated`) e pelo envio, junto das listas.
export function useGetEvaluationsOverviewBanner(): UseQueryResult<EvaluationOverviewBannerResponse, Error> {
  return useRequestQuery<Response<EvaluationOverviewBannerResponse>, EvaluationOverviewBannerResponse>(
    [...evaluationsOverviewKey("banner")],
    { endpoint: EVALUATION_ENDPOINTS.OVERVIEW_BANNER },
    { ...OVERVIEW_QUERY_OPTIONS, select: (res) => res.data as EvaluationOverviewBannerResponse },
  );
}

// GET /evaluations/overview/stats?period — os KPIs do "Visão geral".
export function useGetEvaluationsOverviewStats(period: OverviewPeriod): UseQueryResult<EvaluationOverviewStatsResponse, Error> {
  return useRequestQuery<Response<EvaluationOverviewStatsResponse>, EvaluationOverviewStatsResponse>(
    [...evaluationsOverviewKey("stats", period)],
    { endpoint: EVALUATION_ENDPOINTS.OVERVIEW_STATS, queryParams: { period } },
    { ...OVERVIEW_QUERY_OPTIONS, select: (res) => res.data as EvaluationOverviewStatsResponse },
  );
}

// GET /evaluations/overview/chart?period — séries das 3 abas + insights.
export function useGetEvaluationsOverviewChart(period: OverviewPeriod): UseQueryResult<EvaluationOverviewChartResponse, Error> {
  return useRequestQuery<Response<EvaluationOverviewChartResponse>, EvaluationOverviewChartResponse>(
    [...evaluationsOverviewKey("chart", period)],
    { endpoint: EVALUATION_ENDPOINTS.OVERVIEW_CHART, queryParams: { period } },
    { ...OVERVIEW_QUERY_OPTIONS, select: (res) => res.data as EvaluationOverviewChartResponse },
  );
}
