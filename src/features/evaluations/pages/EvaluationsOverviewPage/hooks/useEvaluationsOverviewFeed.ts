import { EvaluationsOverviewFeedFilters, EvaluationsOverviewSummary } from "@/features/evaluations/types/evaluation.overview.summary.types";
import { useCallback, useEffect, useState } from "react";

// Assinatura do serviço real — troque a implementação por uma chamada de
// API de verdade (ex: GET /evaluations/overview-summary?eventIds=...&period=...).
// Mantida injetável por parâmetro pra não acoplar o hook a um client HTTP
// específico e pra facilitar teste/mocking.
export type FetchEvaluationsOverviewSummary = (
  filters: EvaluationsOverviewFeedFilters,
) => Promise<EvaluationsOverviewSummary>;

interface UseEvaluationsOverviewFeedParams {
  filters: EvaluationsOverviewFeedFilters;
  fetchSummary: FetchEvaluationsOverviewSummary;
}

interface UseEvaluationsOverviewFeedResult {
  summary: EvaluationsOverviewSummary | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

const EMPTY_SUMMARY: EvaluationsOverviewSummary = {
  totalCount: 0,
  availableCount: 0,
  inProgressCount: 0,
  overdueCount: 0,
  statusCounts: {},
};

// Busca o summary agregado de avaliações — nenhum cálculo acontece aqui,
// só orquestração de fetch + estado de loading/error. A agregação em si
// (contagens por status, total, etc.) é responsabilidade do backend.
export function useEvaluationsOverviewFeed({
  filters,
  fetchSummary,
}: UseEvaluationsOverviewFeedParams): UseEvaluationsOverviewFeedResult {
  const [summary, setSummary] = useState<EvaluationsOverviewSummary | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchSummary(filters);
      setSummary(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err
          : new Error("Falha ao carregar resumo de avaliações"),
      );
      setSummary(EMPTY_SUMMARY);
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchSummary, filters.period, filters.eventIds?.join(",")]);

  useEffect(() => {
    load();
  }, [load, reloadToken]);

  const refetch = useCallback(() => setReloadToken((t) => t + 1), []);

  return { summary, isLoading, error, refetch };
}
