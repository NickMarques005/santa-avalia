import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { BaseEvaluationItem, EvaluationApiListItem } from "@/features/evaluations/types/evaluation.item.types";
import { toBaseEvaluationItem } from "@/features/evaluations/helpers/evaluationListMapper.helpers";
import { fetchAllEvaluationPages } from "./evaluationListFetch";
import { myEvaluationsKey } from "./evaluationQueryKeys";

export interface UseGetMyEvaluationsResult {
  evaluations: BaseEvaluationItem[];
  isLoading: boolean;
  /** Buscando (primeira vez OU atualização em segundo plano) — alimenta o "atualizando…" dos controles. */
  isFetching: boolean;
  error: Error | null;
  refetch: () => void;
}

// GET /evaluations/mine (todas as páginas) — as avaliações do usuário logado em eventos, com nomes resolvidos e
// progresso (respondidas/total). Invalidada pelo socket (`evaluation:updated`) e pelo envio.
export function useGetMyEvaluations(opts: { enabled?: boolean } = {}): UseGetMyEvaluationsResult {
  const query = useQuery<EvaluationApiListItem[], Error>({
    queryKey: [...myEvaluationsKey({ scope: "all" })],
    queryFn: () => fetchAllEvaluationPages(EVALUATION_ENDPOINTS.LIST_MINE, { contextType: "event" }),
    enabled: opts.enabled ?? true,
    staleTime: 1000 * 30,
    retry: 1,
    refetchOnWindowFocus: true,
  });

  const evaluations = useMemo(() => (query.data ?? []).map(toBaseEvaluationItem), [query.data]);
  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  return { evaluations, isLoading: query.isLoading, isFetching: query.isFetching, error: query.error ?? null, refetch };
}
