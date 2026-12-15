import { useCallback, useMemo } from "react";
import { asInProgress, isScreenshotMock } from "@/features/evaluations/helpers/screenshotMock"; // TEMP screenshot
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { evaluationDetailKey } from "./evaluationQueryKeys";

export type EvaluationDetailResponse = Response<EvaluationDetailBundle>;

interface UseGetEvaluationDetailResult {
  data: EvaluationDetailBundle | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

const DRAFT_POLL_MS = 1000 * 15;
const TURN_POLL_MS = 1000 * 10;

// Erro de cliente (404/403…) não melhora tentando de novo — só falha de rede/5xx.
const retryOnlyServerErrors = (failureCount: number, error: Error) =>
  !(error instanceof DefaultRequestError && error.status >= 400 && error.status < 500) && failureCount < 2;

// GET /evaluations/:id/detail — bundle da tela de avaliar (avaliação + formulário + evento + projeto + vínculo + sessão +
// equipe + `edit`). `edit` é a decisão do servidor sobre "pode editar agora?" (a mesma do autosave). Quem muda o
// bundle em tempo real é o `EvaluationRealtimeSync` (socket `evaluation:updated`) e as mutations (409 ⇒ somente-leitura).
export function useGetEvaluationDetail(evaluationId: string | undefined): UseGetEvaluationDetailResult {
  const query = useRequestQuery<EvaluationDetailResponse>(
    [...evaluationDetailKey(evaluationId ?? "")],
    { endpoint: EVALUATION_ENDPOINTS.DETAIL(evaluationId ?? "") },
    {
      enabled: !!evaluationId,
      staleTime: 1000 * 20,
      retry: retryOnlyServerErrors,
      // O socket `evaluation:updated` só chega ao próprio avaliador e ignora o eco do autosave: o gestor que olha o
      // rascunho de outra pessoa só o vê evoluir por polling (pausa sozinho com a aba em segundo plano).
      refetchInterval: (q) => {
        const bundle = q.state.data?.data;
        // Apresentação "um projeto por vez": esperando a vez, a tela abre sozinha quando a gestão liberar.
        if (bundle?.edit?.code === "PRESENTATION_PROJECT_NOT_RELEASED") return TURN_POLL_MS;
        return bundle && bundle.evaluation.status === "in_progress" && !bundle.viewer.isEvaluator ? DRAFT_POLL_MS : false;
      },
    },
  );

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  const raw = query.data?.data ?? null;
  const data = useMemo(() => (raw && isScreenshotMock() ? asInProgress(raw) : raw), [raw]); // TEMP screenshot

  return {
    data,
    // `isLoading` (e não `isPending`): com `enabled: false` não fica "carregando" para sempre.
    isLoading: query.isLoading,
    error: query.error ?? null,
    refetch,
  };
}

export default useGetEvaluationDetail;
