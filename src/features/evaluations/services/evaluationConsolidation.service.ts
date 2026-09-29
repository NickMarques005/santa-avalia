import { useCallback, useEffect, useState } from "react";
import { ConsolidatedResult, OutlierFlag } from "@/features/evaluations/types/evaluation.consolidation.types";
import { Evaluation } from "@/features/evaluations/types/evaluation.types";
import {
  PRESENTATION_EVALUATION_PROJECT_ID,
  buildFa8Evaluations,
} from "@/features/evaluations/mocks/presentationEvaluationFixture";
import { LIVE_EVALUATORS } from "@/features/events/mocks/live/liveEventFixtures";

// Ainda não existe EventEvaluationSettings.outlierThresholdPoints
// consultável no mock — usar um valor fixo neutro até essa configuração
// existir de verdade (RDN-4 §2.5).
const DEFAULT_OUTLIER_THRESHOLD_POINTS = 1.5;

// Estado local de descarte manual (mock) — some quando a página recarrega;
// vira PATCH .../evaluations/:id/discard | /restore-discarded
// (EVALUATION_ENDPOINTS.DISCARD/RESTORE_DISCARDED) no backend real.
const discardedEvaluationIds = new Set<string>();

export function isEvaluationDiscarded(evaluationId: string): boolean {
  return discardedEvaluationIds.has(evaluationId);
}

export async function discardEvaluationMock(evaluationId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  discardedEvaluationIds.add(evaluationId);
}

export async function restoreDiscardedEvaluationMock(evaluationId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  discardedEvaluationIds.delete(evaluationId);
}

export function useDiscardEvaluation() {
  const [isPending, setIsPending] = useState(false);

  const setDiscarded = useCallback(async (evaluationId: string, discarded: boolean) => {
    setIsPending(true);
    try {
      if (discarded) await discardEvaluationMock(evaluationId);
      else await restoreDiscardedEvaluationMock(evaluationId);
    } finally {
      setIsPending(false);
    }
  }, []);

  return { setDiscarded, isPending };
}

// Cálculo on-demand a partir das Evaluations completed (e não discarded) do
// formAssignmentId/round (RDN-4 §4 — nunca persistido). Outlier é sempre
// calculado e exibido pra toda avaliação completa, mesmo antes de qualquer
// descarte; só a MÉDIA exclui descartadas.
export function calculateConsolidatedResult(formAssignmentId: string, round = 1): ConsolidatedResult {
  const evaluations = buildFa8Evaluations().filter(
    (e) => e.formAssignmentId === formAssignmentId && e.round === round,
  );
  const completed = evaluations.filter(
    (e) => e.status === "completed" && typeof e.finalGrade === "number",
  );
  const consideredGrades = completed
    .filter((e) => !isEvaluationDiscarded(e.id))
    .map((e) => e.finalGrade as number);
  const mean = consideredGrades.length
    ? consideredGrades.reduce((sum, g) => sum + g, 0) / consideredGrades.length
    : 0;

  const outliers: OutlierFlag[] = completed
    .map((e): OutlierFlag => {
      const grade = e.finalGrade as number;
      const deviation = Math.round((grade - mean) * 100) / 100;
      return {
        evaluationId: e.id,
        evaluatorId: e.evaluatorId,
        evaluatorName: LIVE_EVALUATORS[e.evaluatorId]?.name ?? e.evaluatorId,
        grade,
        deviation,
        discarded: isEvaluationDiscarded(e.id),
      };
    })
    .filter((flag) => Math.abs(flag.deviation) >= DEFAULT_OUTLIER_THRESHOLD_POINTS);

  return {
    contextType: "event",
    formAssignmentId,
    projectId: PRESENTATION_EVALUATION_PROJECT_ID,
    round,
    finalGrade: Math.round(mean * 100) / 100,
    method: "simpleMean",
    evaluationsConsidered: consideredGrades.length,
    evaluationsDiscarded: completed.filter((e) => isEvaluationDiscarded(e.id)).length,
    outliers,
    computedAt: new Date().toISOString(),
  };
}

// Vira GET .../form-assignments/:formAssignmentId/consolidated
// (EVALUATION_ENDPOINTS.CONSOLIDATED) quando o backend existir — o cálculo
// em si é sempre server-side lá; aqui, mock, roda no cliente.
export async function fetchConsolidatedResultMock(
  formAssignmentId: string,
  round = 1,
): Promise<ConsolidatedResult> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return calculateConsolidatedResult(formAssignmentId, round);
}

// Lista completa de Evaluations completed do vínculo/round — usada pela
// PerEvaluatorBreakdown pra cruzar com ConsolidatedResult.outliers (que só
// traz as que destoam da média). Vira GET .../evaluations?formAssignmentId=
// (com status=completed) no backend real.
export async function fetchFormAssignmentEvaluationsMock(
  formAssignmentId: string,
  round = 1,
): Promise<Evaluation[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return buildFa8Evaluations().filter(
    (e) => e.formAssignmentId === formAssignmentId && e.round === round && e.status === "completed",
  );
}

interface UseGetFormAssignmentEvaluationsResult {
  data: Evaluation[];
  isLoading: boolean;
}

export function useGetFormAssignmentEvaluations(
  formAssignmentId: string | undefined,
  round = 1,
): UseGetFormAssignmentEvaluationsResult {
  const [data, setData] = useState<Evaluation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!formAssignmentId) {
      setData([]);
      setIsLoading(false);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    fetchFormAssignmentEvaluationsMock(formAssignmentId, round).then((result) => {
      if (!cancelled) {
        setData(result);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [formAssignmentId, round]);

  return { data, isLoading };
}

interface UseGetConsolidatedResultResult {
  data: ConsolidatedResult | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useGetConsolidatedResult(
  formAssignmentId: string | undefined,
  round = 1,
): UseGetConsolidatedResultResult {
  const [data, setData] = useState<ConsolidatedResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const load = useCallback(async () => {
    if (!formAssignmentId) {
      setData(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchConsolidatedResultMock(formAssignmentId, round);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Falha ao calcular consolidação"));
    } finally {
      setIsLoading(false);
    }
  }, [formAssignmentId, round]);

  useEffect(() => {
    load();
  }, [load, reloadToken]);

  const refetch = useCallback(() => setReloadToken((t) => t + 1), []);

  return { data, isLoading, error, refetch };
}
