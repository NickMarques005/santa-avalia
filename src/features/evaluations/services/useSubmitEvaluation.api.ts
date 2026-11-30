import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { FormResponses, FormScoringData } from "@/shared/types/form/form.response.types";
import type { FormSection } from "@/shared/types/form/form.types";
import type { Evaluation } from "@/shared/types/evaluation/evaluation.types";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { formResponsesToEvaluationAnswers } from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { applyEditBlockFromError, isFormRevisionChanged, patchEditStateInCache } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import type { EvaluationTimer } from "@/shared/types/evaluation/evaluationTimer.types";
import { liveEventKey } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";
import { presentationEvaluationsKey, presentationProjectsKey } from "@/features/presentations/services/presentation.api";
import { EVALUATIONS_OVERVIEW_KEY, MY_EVALUATIONS_KEY, eventEvaluationsKey, evaluationDetailKey } from "./evaluationQueryKeys";
import { getKnownAnsweredIds, rememberSavedAnswers } from "./evaluationAnswerSync";

export interface SubmitEvaluationParams {
  evaluationId: string;
  sections: FormSection[];
  responses: FormResponses;
  scoringData?: FormScoringData;
  generalFeedback?: string;
  // Só vale no modo de nota manual (opt-in do organizador); nos demais o servidor ignora.
  finalGrade?: number;
}

interface SubmitVars {
  evaluationId: string;
  answers: ReturnType<typeof formResponsesToEvaluationAnswers>;
  generalFeedback?: string;
  finalGrade?: number;
  formRevision?: number;
}

type DetailCache = Response<EvaluationDetailBundle> | undefined;

// PATCH /evaluations/:id/submit — envia o snapshot completo. A nota nasce SEMPRE no servidor, por modo (calculada /
// manual / sem nota): o cliente só manda `finalGrade` no modo manual. Sucesso ⇒ a avaliação vira `completed` no cache
// (a página passa a somente-leitura) e as listas são invalidadas. Erro de edição bloqueada fecha a página em
// somente-leitura; os demais (400: nota ausente/fora da faixa, rubrica pendente) voltam para quem chamou.
export function useSubmitEvaluation() {
  const queryClient = useQueryClient();
  const mutation = useRequestMutation<Response<Evaluation>, DefaultRequestError, SubmitVars>({
    requestConfig: ({ evaluationId, answers, generalFeedback, finalGrade, formRevision }) => ({
      endpoint: EVALUATION_ENDPOINTS.SUBMIT(evaluationId),
      method: "PATCH",
      data: { answers, generalFeedback, finalGrade, formRevision },
    }),
    retry: false,
  });

  const { mutateAsync: mutate } = mutation;

  const mutateAsync = useCallback(
    async ({ evaluationId, sections, responses, scoringData, generalFeedback, finalGrade }: SubmitEvaluationParams) => {
      const cached = queryClient.getQueryData<DetailCache>([...evaluationDetailKey(evaluationId)]);
      const known = getKnownAnsweredIds(evaluationId, cached?.data?.evaluation.answers);
      const answers = formResponsesToEvaluationAnswers(sections, responses, scoringData, known);

      let response: Response<Evaluation>;
      try {
        response = await mutate({ evaluationId, answers, generalFeedback, finalGrade, formRevision: cached?.data?.form.revision ?? 0 });
      } catch (error) {
        // Form revisado desde que a tela abriu: nunca envia contra uma versão que o avaliador não viu — refaz o bundle
        // (as perguntas novas aparecem, as respostas locais ficam) e devolve o erro para ele revisar e enviar de novo.
        if (isFormRevisionChanged(error)) {
          await queryClient.refetchQueries({ queryKey: [...evaluationDetailKey(evaluationId)], exact: true });
          throw error;
        }
        applyEditBlockFromError(queryClient, evaluationId, error);
        throw error;
      }

      rememberSavedAnswers(evaluationId, answers);
      const submitted = response.data;
      patchEditStateInCache(
        queryClient,
        evaluationId,
        {
          allowed: false,
          code: "EVALUATION_NOT_EDITABLE",
          message: "Esta avaliação já foi finalizada e não pode mais ser editada.",
          details: { status: "completed" },
        },
        submitted
          ? { status: submitted.status, finalGrade: submitted.finalGrade, finalPercentage: submitted.finalPercentage, gradeSource: submitted.gradeSource, updatedAt: submitted.updatedAt }
          : { status: "completed" },
      );
      // O envio ENCERRA o cronômetro e devolve o estado final — grava já, sem esperar o socket.
      const endedTimer = (submitted as { timer?: EvaluationTimer | null } | undefined)?.timer;
      if (endedTimer !== undefined) {
        queryClient.setQueryData<DetailCache>([...evaluationDetailKey(evaluationId)], (old) =>
          old?.data
            ? {
                ...old,
                data: {
                  ...old.data,
                  evaluation: { ...old.data.evaluation, timer: endedTimer },
                  presentation: old.data.presentation ? { ...old.data.presentation, timer: endedTimer } : old.data.presentation,
                },
              }
            : old,
        );
      }
      void queryClient.invalidateQueries({ queryKey: [...MY_EVALUATIONS_KEY] });
      void queryClient.invalidateQueries({ queryKey: [...EVALUATIONS_OVERVIEW_KEY] });
      // Listas do contexto (live do evento / apresentação): o socket só as corrige enquanto a tela delas está montada —
      // quem avaliou fora dela voltaria ao cache antigo ("Em andamento") até recarregar a página.
      const { eventId, presentationId } = submitted ?? cached?.data?.evaluation ?? {};
      if (eventId) {
        void queryClient.invalidateQueries({ queryKey: [...liveEventKey(eventId)] });
        void queryClient.invalidateQueries({ queryKey: [...eventEvaluationsKey(eventId)] });
      }
      if (presentationId) {
        void queryClient.invalidateQueries({ queryKey: [...presentationEvaluationsKey(presentationId)] });
        void queryClient.invalidateQueries({ queryKey: [...presentationProjectsKey(presentationId)] });
      }
      return response;
    },
    [mutate, queryClient],
  );

  return { mutateAsync, isPending: mutation.isPending };
}
