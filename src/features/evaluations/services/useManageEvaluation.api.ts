import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { Evaluation } from "@/features/evaluations/types/evaluation.types";
import {
  EVALUATIONS_OVERVIEW_KEY,
  MY_EVALUATIONS_KEY,
  evaluationDetailKey,
  eventEvaluationsKey,
  eventResultsKey,
  openAssignmentsKey,
} from "./evaluationQueryKeys";
import { publicProjectKeys } from "@/features/projects/services/public/publicProject.keys";

// Ações de GESTÃO sobre uma avaliação (exigem canManageEvaluations — exceto no-show/undo-no-show, que o próprio avaliador também usa; evento em andamento — descartar/restaurar também
// com o evento encerrado):
//  - lock: bloqueia a edição do avaliador; unlock: remove o bloqueio — e, numa avaliação ENVIADA, REABRE (a nota some até
//    o novo envio) e numa "não compareceu" volta a disponível;
//  - no-show: marca ausência; discard/restore: tira/devolve da consolidação (motivo opcional, só para o organizador).
//  - undo-no-show: o PRÓPRIO avaliador desfaz o "não compareceu" que marcou (até o fim da sessão).
//  - hide/show-public-feedback: esconde/mostra o comentário geral na página pública do projeto (a nota continua).
export type ManageEvaluationAction =
  | "lock"
  | "unlock"
  | "no-show"
  | "undo-no-show"
  | "discard"
  | "restore"
  | "hide-public-feedback"
  | "show-public-feedback";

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
  "undo-no-show": EVALUATION_ENDPOINTS.NO_SHOW_UNDO,
  discard: EVALUATION_ENDPOINTS.DISCARD,
  restore: EVALUATION_ENDPOINTS.RESTORE_DISCARDED,
  "hide-public-feedback": EVALUATION_ENDPOINTS.PUBLIC_FEEDBACK,
  "show-public-feedback": EVALUATION_ENDPOINTS.PUBLIC_FEEDBACK,
};

const bodyOf = (action: ManageEvaluationAction, reason?: string) => {
  // discard: motivo interno; unlock que reabre uma enviada: motivo enviado ao avaliador.
  if (action === "discard" || action === "unlock") return { reason: reason?.trim() || undefined };
  if (action === "hide-public-feedback" || action === "show-public-feedback") {
    return { hidden: action === "hide-public-feedback" };
  }
  return undefined;
};

export function useManageEvaluation() {
  const queryClient = useQueryClient();

  const mutation = useRequestMutation<Response<Evaluation>, DefaultRequestError, ManageEvaluationVars>({
    requestConfig: ({ action, evaluationId, reason }) => ({
      endpoint: ENDPOINT_BY_ACTION[action](evaluationId),
      method: "PATCH",
      data: bodyOf(action, reason),
    }),
    // Transição de estado: repetir sozinho daria 409 na 2ª tentativa.
    retry: false,
    onSuccess: (_response, { action, evaluationId, eventId, projectId }) => {
      if (action === "hide-public-feedback" || action === "show-public-feedback") {
        void queryClient.invalidateQueries({ queryKey: [...publicProjectKeys.all] });
      }
      void queryClient.invalidateQueries({ queryKey: [...evaluationDetailKey(evaluationId)] });
      void queryClient.invalidateQueries({ queryKey: [...MY_EVALUATIONS_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...EVALUATIONS_OVERVIEW_KEY] });
      if (eventId) {
        void queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
        void queryClient.invalidateQueries({ queryKey: [...eventResultsKey(eventId)] });
        void queryClient.invalidateQueries({ queryKey: [...openAssignmentsKey(eventId)] });
        if (projectId) {
          // consolidação e resultado do projeto (qualquer vínculo)
          void queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
        }
      }
    },
  });

  const { mutateAsync } = mutation;
  const run = useCallback((vars: ManageEvaluationVars) => mutateAsync(vars), [mutateAsync]);

  return { run, isPending: mutation.isPending, pendingVars: mutation.isPending ? mutation.variables : undefined };
}
