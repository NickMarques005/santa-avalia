import { useCallback } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { ConsolidatedResult } from "@/features/evaluations/types/evaluation.consolidation.types";
import { consolidatedKey } from "./evaluationQueryKeys";

export interface UseGetConsolidatedResultParams {
  eventId: string | undefined;
  projectId: string | undefined;
  formAssignmentId: string | undefined;
  // Sem round = o que conta para o projeto (o último com avaliação válida).
  round?: number;
  enabled?: boolean;
}

interface UseGetConsolidatedResultResult {
  data: ConsolidatedResult | null;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  refetch: () => void;
}

// GET .../form-assignments/:faId/consolidated — nota consolidada de 1 vínculo + cada avaliador (nome, nota, desvio,
// peso, outlier, descarte). Só gestão (`canManageEvaluations`). Calculado no servidor, sempre fresco.
export function useGetConsolidatedResult({
  eventId,
  projectId,
  formAssignmentId,
  round,
  enabled = true,
}: UseGetConsolidatedResultParams): UseGetConsolidatedResultResult {
  const ready = !!eventId && !!projectId && !!formAssignmentId;
  const query = useRequestQuery<Response<ConsolidatedResult>>(
    [...consolidatedKey(eventId ?? "", projectId ?? "", formAssignmentId ?? "", round)],
    {
      endpoint: ready ? EVALUATION_ENDPOINTS.CONSOLIDATED(eventId, projectId, formAssignmentId) : "",
      queryParams: round ? { round } : undefined,
    },
    { enabled: enabled && ready, staleTime: 1000 * 10, retry: 1 },
  );

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  return {
    data: query.data?.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error ?? null,
    refetch,
  };
}
