import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { Evaluation } from "@/features/evaluations/types/evaluation.types";
import { EVALUATIONS_OVERVIEW_KEY, MY_EVALUATIONS_KEY, evaluationDetailKey, eventEvaluationsKey, eventResultsKey } from "./evaluationQueryKeys";

// Ações de GESTÃO sobre uma avaliação (exigem canManageEvaluations; evento em andamento — descartar/restaurar também
// com o evento encerrado):
//  - lock: bloqueia a edição do avaliador; unlock: remove o bloqueio — e, numa avaliação ENVIADA, REABRE (a nota some até
//    o novo envio) e numa "não compareceu" volta a disponível;
//  - no-show: marca ausência; discard/restore: tira/devolve da consolidação (motivo opcional, só para o organizador).
export type ManageEvaluationAction = "lock" | "unlock" | "no-show" | "discard" | "restore";

export interface ManageEvaluationVars {
  action: ManageEvaluationAction;
  evaluationId: string;
  // Contexto para invalidar o que depende da avaliação (listas do evento, consolidação, ranking).
  eventId?: string | null;
  projectId?: string | null;
  reason?: string;
}

const ENDPOINT_BY_ACTION: Record<ManageEvaluationAction, (id: string) => string> = {
  lock: EVALUATION_ENDPOINTS.LOCK,
  unlock: EVALUATION_ENDPOINTS.UNLOCK,
  "no-show": EVALUATION_ENDPOINTS.NO_SHOW,
  discard: EVALUATION_ENDPOINTS.DISCARD,
  restore: EVALUATION_ENDPOINTS.RESTORE_DISCARDED,
};

export function useManageEvaluation() {
  const queryClient = useQueryClient();

  const mutation = useRequestMutation<Response<Evaluation>, DefaultRequestError, ManageEvaluationVars>({
    requestConfig: ({ action, evaluationId, reason }) => ({
      endpoint: ENDPOINT_BY_ACTION[action](evaluationId),
      method: "PATCH",
      data: action === "discard" ? { reason: reason?.trim() || undefined } : undefined,
    }),
    // Transição de estado: repetir sozinho daria 409 na 2ª tentativa.
    retry: false,
    onSuccess: (_response, { evaluationId, eventId, projectId }) => {
      void queryClient.invalidateQueries({ queryKey: [...evaluationDetailKey(evaluationId)] });
      void queryClient.invalidateQueries({ queryKey: [...MY_EVALUATIONS_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...EVALUATIONS_OVERVIEW_KEY] });
      if (eventId) {
        void queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
        void queryClient.invalidateQueries({ queryKey: [...eventResultsKey(eventId)] });
        if (projectId) {
          // consolidação e resultado do projeto (qualquer vínculo/round)
          void queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
        }
      }
    },
  });

  const { mutateAsync } = mutation;
  const run = useCallback((vars: ManageEvaluationVars) => mutateAsync(vars), [mutateAsync]);

  return { run, isPending: mutation.isPending, pendingVars: mutation.isPending ? mutation.variables : undefined };
}
