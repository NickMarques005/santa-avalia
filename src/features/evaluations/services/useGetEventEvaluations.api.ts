import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { BaseEvaluationItem, EvaluationApiListItem } from "@/features/evaluations/types/evaluation.item.types";
import { toBaseEvaluationItem } from "@/features/evaluations/helpers/evaluationListMapper.helpers";
import { fetchAllEvaluationPages } from "./evaluationListFetch";
import { eventEvaluationsKey } from "./evaluationQueryKeys";

export interface UseGetEventEvaluationsParams {
  eventId: string | null | undefined;
  enabled?: boolean;
  // Só as do próprio usuário (GET /evaluations/mine?eventId=) — não exige canManageEvaluations.
  mine?: boolean;
}

export interface UseGetEventEvaluationsResult {
  evaluations: BaseEvaluationItem[];
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  refetch: () => void;
}

// GET /events/:id/evaluations (todas as páginas) — visão de GESTÃO do evento (exige canManageEvaluations): todas as
// avaliações, inclusive as descartadas (`discarded`) e o motivo. Atualizada pelo socket do evento.
export function useGetEventEvaluations({ eventId, enabled = true, mine = false }: UseGetEventEvaluationsParams): UseGetEventEvaluationsResult {
  const query = useQuery<EvaluationApiListItem[], Error>({
    queryKey: [...eventEvaluationsKey(eventId ?? "", { scope: mine ? "mine" : "all" })],
    queryFn: () =>
      mine
        ? fetchAllEvaluationPages(EVALUATION_ENDPOINTS.LIST_MINE, { eventId: eventId ?? "" })
        : fetchAllEvaluationPages(EVALUATION_ENDPOINTS.LIST_BY_EVENT(eventId ?? "")),
    enabled: enabled && !!eventId,
    staleTime: 1000 * 20,
    retry: 1,
  });

  const evaluations = useMemo(() => (query.data ?? []).map(toBaseEvaluationItem), [query.data]);
  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  return { evaluations, isLoading: query.isLoading, isFetching: query.isFetching, error: query.error ?? null, refetch };
}
