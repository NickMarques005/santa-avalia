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
import { applyEditBlockFromError, isFormRevisionChanged } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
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
  // `Form.revision` que a tela está mostrando — revisado no meio do caminho ⇒ 409 FORM_REVISION_CHANGED.
  formRevision?: number;
}

type DetailCache = Response<EvaluationDetailBundle> | undefined;

// PATCH /evaluations/:id — autosave incremental (o servidor mescla por pergunta). O primeiro salvamento tira a avaliação
// de `scheduled/available` ⇒ `in_progress` (o cabeçalho da página acompanha). Recusa de edição (409/403 com código de
// bloqueio) fecha a página em somente-leitura com a causa e propaga o erro — o AutoSaveProvider mostra "erro ao salvar".
export function useAutoSaveEvaluation() {
  const queryClient = useQueryClient();
  const mutation = useRequestMutation<Response<unknown>, DefaultRequestError, UpdateAnswersVars>({
    requestConfig: ({ evaluationId, answers, formRevision }) => ({
      endpoint: EVALUATION_ENDPOINTS.UPDATE(evaluationId),
      method: "PATCH",
      data: { answers, formRevision },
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

      const detailKey = [...evaluationDetailKey(evaluationId)];
      try {
        await mutate({ evaluationId, answers, formRevision: cached?.data?.form.revision ?? 0 });
      } catch (error) {
        if (!isFormRevisionChanged(error)) {
          applyEditBlockFromError(queryClient, evaluationId, error);
          throw error;
        }
        // A organização publicou uma revisão do form: refaz o bundle (perguntas novas na tela — as respostas locais
        // ficam) e salva de novo já na revisão nova. Respostas de perguntas removidas são ignoradas pelo servidor.
        await queryClient.refetchQueries({ queryKey: detailKey, exact: true });
        const fresh = queryClient.getQueryData<DetailCache>(detailKey);
        try {
          await mutate({ evaluationId, answers, formRevision: fresh?.data?.form.revision ?? 0 });
        } catch (retryError) {
          applyEditBlockFromError(queryClient, evaluationId, retryError);
          throw retryError;
        }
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
