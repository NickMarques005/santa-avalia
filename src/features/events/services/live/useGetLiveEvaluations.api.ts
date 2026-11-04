import {
  keepPreviousData,
  useInfiniteQuery,
  type InfiniteData,
  type UseInfiniteQueryResult,
} from "@tanstack/react-query";
import { makeRequest } from "@/resources/api/MakeRequest";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { LiveEvaluationsPage, LiveEvaluationsQuery } from "@/features/events/types/event.live.evaluation.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export const LIVE_EVALUATIONS_PAGE_SIZE = 50;

// Sob `liveEventKey` (posição 3 = "evaluations") para o socket poder invalidar junto com as demais listagens do
// live. Os filtros entram na chave: trocar qualquer um refaz a listagem desde a página 1.
export const liveEvaluationsKey = (eventId: string, query: LiveEvaluationsQuery) =>
  [...liveEventKey(eventId), "evaluations", query] as const;

export async function fetchLiveEvaluationsPage(
  eventId: string,
  query: LiveEvaluationsQuery,
  page: number,
  asOf?: string,
): Promise<LiveEvaluationsPage> {
  const response = await makeRequest<Response<LiveEvaluationsPage>>({
    endpoint: EVENT_ENDPOINTS.LIVE_EVALUATIONS(eventId),
    queryParams: {
      scope: query.scope,
      search: query.search || undefined,
      status: query.status,
      disciplineId: query.disciplineId,
      sessionId: query.sessionId,
      projectId: query.projectId,
      evaluationId: query.evaluationId,
      page,
      pageSize: LIVE_EVALUATIONS_PAGE_SIZE,
      asOf,
    },
  });
  if (!response.data) throw new Error(response.error ?? response.message ?? "Não foi possível carregar as avaliações.");
  return response.data;
}

export interface UseGetLiveEvaluationsParams {
  eventId: string | null | undefined;
  query: LiveEvaluationsQuery;
  enabled?: boolean;
}

// Parâmetro de cada página: o `asOf` viaja junto, derivado da página ANTERIOR já buscada — assim o refetch (que
// refaz as páginas em sequência) também mantém o mesmo relógio em todas elas.
interface LiveEvaluationsPageParam {
  page: number;
  asOf?: string;
}

// Aba "Avaliações" do live (`GET events/:id/live/evaluations`): busca, filtros e paginação por avaliação resolvidos no
// backend. As páginas seguintes reenviam o `asOf` da primeira, então o servidor classifica sessões/status com o mesmo
// relógio e a ordem não muda no meio da leitura. `keepPreviousData` evita a lista piscar a cada tecla digitada.
export function useGetLiveEvaluations({
  eventId,
  query,
  enabled = true,
}: UseGetLiveEvaluationsParams): UseInfiniteQueryResult<InfiniteData<LiveEvaluationsPage>, Error> {
  return useInfiniteQuery<
    LiveEvaluationsPage,
    Error,
    InfiniteData<LiveEvaluationsPage>,
    readonly unknown[],
    LiveEvaluationsPageParam
  >({
    queryKey: liveEvaluationsKey(eventId ?? "", query),
    queryFn: ({ pageParam }) => fetchLiveEvaluationsPage(eventId as string, query, pageParam.page, pageParam.asOf),
    initialPageParam: { page: 1 },
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.pageSize < lastPage.total ? { page: lastPage.page + 1, asOf: lastPage.asOf } : undefined,
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
  });
}

export default useGetLiveEvaluations;
