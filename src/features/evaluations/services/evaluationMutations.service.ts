import { useCallback, useState } from "react";
import { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { FormSection } from "@/features/form/types/form.types";
import { formResponsesToEvaluationAnswers } from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { saveEvaluationDraft, clearEvaluationDraft, markEvaluationSubmitted } from "./evaluationDraftStore";

interface AutoSaveEvaluationParams {
  evaluationId: string;
  sections: FormSection[];
  responses: FormResponses;
  scoringData?: FormScoringData;
}

// Vira PATCH .../evaluations/:id (EVALUATION_ENDPOINTS.AUTOSAVE, autosave
// incremental de answers) quando o backend existir — hoje só grava o
// rascunho localmente (evaluationDraftStore.ts).
export async function autoSaveEvaluationMock(params: AutoSaveEvaluationParams): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const answers = formResponsesToEvaluationAnswers(params.sections, params.responses, params.scoringData);
  saveEvaluationDraft(params.evaluationId, answers);
}

export function useAutoSaveEvaluation() {
  const [isPending, setIsPending] = useState(false);

  const mutateAsync = useCallback(async (params: AutoSaveEvaluationParams) => {
    setIsPending(true);
    try {
      await autoSaveEvaluationMock(params);
    } finally {
      setIsPending(false);
    }
  }, []);

  return { mutateAsync, isPending };
}

interface SubmitEvaluationParams {
  evaluationId: string;
  sections: FormSection[];
  responses: FormResponses;
  scoringData?: FormScoringData;
  generalFeedback?: string;
}

// Vira PATCH .../evaluations/:id/submit (EVALUATION_ENDPOINTS.SUBMIT) quando
// o backend existir — o cálculo de finalGrade lá é sempre server-side
// (nunca confiar em nota calculada no cliente, RDN-4 §4.0), então o mock
// também não calcula/persiste finalGrade aqui — só marca como enviada e
// limpa o rascunho local.
export async function submitEvaluationMock(params: SubmitEvaluationParams): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  clearEvaluationDraft(params.evaluationId);
  markEvaluationSubmitted(params.evaluationId);
}

export function useSubmitEvaluation() {
  const [isPending, setIsPending] = useState(false);

  const mutateAsync = useCallback(async (params: SubmitEvaluationParams) => {
    setIsPending(true);
    try {
      await submitEvaluationMock(params);
    } finally {
      setIsPending(false);
    }
  }, []);

  return { mutateAsync, isPending };
}
