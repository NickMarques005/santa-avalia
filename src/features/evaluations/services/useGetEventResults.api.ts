import { useCallback } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EventResults, ProjectResult } from "@/features/evaluations/types/evaluation.consolidation.types";
import { eventResultsKey, projectResultKey } from "./evaluationQueryKeys";

interface QueryResult<T> {
  data: T | null;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  refetch: () => void;
}

// GET /events/:id/results — ranking do evento (nota consolidada por projeto; empate = mesma posição; sem nota por
// último). Só gestão. O servidor recalcula na hora o que estiver defasado, então vem sempre coerente.
export function useGetEventResults(eventId: string | null | undefined, opts: { enabled?: boolean } = {}): QueryResult<EventResults> {
  const query = useRequestQuery<Response<EventResults>>(
    [...eventResultsKey(eventId ?? "")],
    { endpoint: EVALUATION_ENDPOINTS.EVENT_RESULTS(eventId ?? "") },
    { enabled: (opts.enabled ?? true) && !!eventId, staleTime: 1000 * 15, retry: 1 },
  );
  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);
  return { data: query.data?.data ?? null, isLoading: query.isLoading, isFetching: query.isFetching, error: query.error ?? null, refetch };
}

// GET /events/:id/projects/:pid/result — resultado de 1 projeto (nota, posição, nota por formulário com peso).
// `T` = ProjectResult para a gestão; EvaluatorProjectResult para o avaliador (o servidor devolve a versão enxuta).
export function useGetProjectResult<T = ProjectResult>(
  eventId: string | null | undefined,
  projectId: string | null | undefined,
  opts: { enabled?: boolean } = {},
): QueryResult<T> {
  const ready = !!eventId && !!projectId;
  const query = useRequestQuery<Response<T>>(
    [...projectResultKey(eventId ?? "", projectId ?? "")],
    { endpoint: ready ? EVALUATION_ENDPOINTS.PROJECT_RESULT(eventId, projectId) : "" },
    { enabled: (opts.enabled ?? true) && ready, staleTime: 1000 * 15, retry: 1 },
  );
  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);
  return { data: query.data?.data ?? null, isLoading: query.isLoading, isFetching: query.isFetching, error: query.error ?? null, refetch };
}
