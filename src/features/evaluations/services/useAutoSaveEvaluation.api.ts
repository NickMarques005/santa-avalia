import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import type { FormSection } from "@/features/form/types/form.types";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { formResponsesToEvaluationAnswers } from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { applyEditBlockFromError } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import { evaluationDetailKey } from "./evaluationQueryKeys";
import { getKnownAnsweredIds, rememberSavedAnswers } from "./evaluationAnswerSync";

interface AutoSaveEvaluationParams {
  evaluationId: string;
  sections: FormSection[];
  responses: FormResponses;
  scoringData?: FormScoringData;
}

interface UpdateAnswersVars {
  evaluationId: string;
  answers: ReturnType<typeof formResponsesToEvaluationAnswers>;
}

type DetailCache = Response<EvaluationDetailBundle> | undefined;

// PATCH /evaluations/:id — autosave incremental (o servidor mescla por pergunta). O primeiro salvamento tira a avaliação
// de `scheduled/available` ⇒ `in_progress` (o cabeçalho da página acompanha). Recusa de edição (409/403 com código de
// bloqueio) fecha a página em somente-leitura com a causa e propaga o erro — o AutoSaveProvider mostra "erro ao salvar".
export function useAutoSaveEvaluation() {
  const queryClient = useQueryClient();
  const mutation = useRequestMutation<Response<unknown>, DefaultRequestError, UpdateAnswersVars>({
    requestConfig: ({ evaluationId, answers }) => ({
      endpoint: EVALUATION_ENDPOINTS.UPDATE(evaluationId),
      method: "PATCH",
      data: { answers },
    }),
    // Salvar é idempotente, mas quem repete é o próximo ciclo do debounce — sem retry em cima de um 409.
    retry: false,
  });

  const { mutateAsync: mutate } = mutation;

  const mutateAsync = useCallback(
    async ({ evaluationId, sections, responses, scoringData }: AutoSaveEvaluationParams) => {
      const cached = queryClient.getQueryData<DetailCache>([...evaluationDetailKey(evaluationId)]);
      const known = getKnownAnsweredIds(evaluationId, cached?.data?.evaluation.answers);
      const answers = formResponsesToEvaluationAnswers(sections, responses, scoringData, known);
      if (answers.length === 0) return;

      try {
        await mutate({ evaluationId, answers });
      } catch (error) {
        applyEditBlockFromError(queryClient, evaluationId, error);
        throw error;
      }

      rememberSavedAnswers(evaluationId, answers);
      queryClient.setQueryData<DetailCache>([...evaluationDetailKey(evaluationId)], (old) => {
        const status = old?.data?.evaluation.status;
        if (!old?.data || (status !== "scheduled" && status !== "available" && status !== "overdue")) return old;
        return { ...old, data: { ...old.data, evaluation: { ...old.data.evaluation, status: "in_progress" } } };
      });
    },
    [mutate, queryClient],
  );

  return { mutateAsync, isPending: mutation.isPending };
}
