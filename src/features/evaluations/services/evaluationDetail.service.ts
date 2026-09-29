import { useCallback, useEffect, useState } from "react";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { buildEvaluationDetailBundle } from "@/features/evaluations/mocks/presentationEvaluationFixture";
import { getEvaluationDraft, getSubmittedEvaluationRecord } from "./evaluationDraftStore";

// Assinatura do serviço real — troque por GET .../evaluations/:id
// (EVALUATION_ENDPOINTS.GET_BY_ID) quando o domínio evaluations existir no
// backend (RDN-4 §3). Injetável (mesmo padrão de useEvaluationsOverviewFeed)
// pra não acoplar o hook a um client HTTP específico.
export type FetchEvaluationDetail = (evaluationId: string) => Promise<EvaluationDetailBundle | null>;

export async function fetchEvaluationDetailMock(evaluationId: string): Promise<EvaluationDetailBundle | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const bundle = buildEvaluationDetailBundle(evaluationId);
  if (!bundle) return null;

  const draft = getEvaluationDraft(evaluationId);
  const submitted = getSubmittedEvaluationRecord(evaluationId);

  if (!draft && !submitted) return bundle;

  return {
    ...bundle,
    evaluation: {
      ...bundle.evaluation,
      answers: draft?.answers ?? bundle.evaluation.answers,
      status: submitted ? "completed" : bundle.evaluation.status,
      updatedAt: submitted?.submittedAt ?? draft?.savedAt ?? bundle.evaluation.updatedAt,
    },
  };
}

interface UseGetEvaluationDetailResult {
  data: EvaluationDetailBundle | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useGetEvaluationDetail(
  evaluationId: string | undefined,
  fetchDetail: FetchEvaluationDetail = fetchEvaluationDetailMock,
): UseGetEvaluationDetailResult {
  const [data, setData] = useState<EvaluationDetailBundle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const load = useCallback(async () => {
    if (!evaluationId) {
      setData(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchDetail(evaluationId);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Falha ao carregar avaliação"));
    } finally {
      setIsLoading(false);
    }
  }, [evaluationId, fetchDetail]);

  useEffect(() => {
    load();
  }, [load, reloadToken]);

  const refetch = useCallback(() => setReloadToken((t) => t + 1), []);

  return { data, isLoading, error, refetch };
}
