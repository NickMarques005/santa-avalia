import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { makeRequest } from "@/resources/api/MakeRequest";
import { PUBLIC_EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import type { FormSection } from "@/features/form/types/form.types";
import { formResponsesToEvaluationAnswers } from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { getKnownAnsweredIds, rememberSavedAnswers } from "@/features/evaluations/services/evaluationAnswerSync";
import type { ExternalInviteOverview, ExternalSubmitResult, ExternalTargetBundle } from "../types/externalEvaluation.types";

/**
 * Avaliador externo (magic link) — rotas públicas, o token é a credencial. Sem retry: 404/409/429 são estados
 * definitivos da tela (link inválido, evento encerrado, muitas tentativas), não falhas passageiras.
 */

const NO_RETRY = { retry: false, refetchOnWindowFocus: false, refetchOnReconnect: false } as const;

export const externalOverviewKey = (token: string) => ["external-evaluation", token] as const;
export const externalTargetKey = (token: string, projectId: string, formId: string) =>
  ["external-evaluation", token, projectId, formId] as const;

export const useExternalInviteOverview = (token: string | undefined) =>
  useRequestQuery<Response<ExternalInviteOverview>>(
    [...externalOverviewKey(token ?? "")],
    { endpoint: PUBLIC_EVALUATION_ENDPOINTS.OVERVIEW(token ?? ""), method: "GET" },
    { enabled: !!token, ...NO_RETRY },
  );

export const useExternalTarget = (token: string | undefined, projectId: string | undefined, formId: string | undefined) =>
  useRequestQuery<Response<ExternalTargetBundle>>(
    [...externalTargetKey(token ?? "", projectId ?? "", formId ?? "")],
    { endpoint: PUBLIC_EVALUATION_ENDPOINTS.TARGET(token ?? "", projectId ?? "", formId ?? ""), method: "GET" },
    // Sem cache reaproveitado: ao voltar da lista, o rascunho vem do servidor (outra aba pode ter salvo).
    { enabled: !!token && !!projectId && !!formId, ...NO_RETRY, staleTime: 0, gcTime: 0 },
  );

interface ExternalTargetRef {
  token: string;
  projectId: string;
  formId: string;
}

/** Chave do conjunto "perguntas já salvas" (para mandar `null` nas apagadas) — mesmo mecanismo do avaliador membro. */
const syncKey = ({ token, projectId, formId }: ExternalTargetRef) => `external:${token}:${projectId}:${formId}`;

/** Autosave incremental (o 1º salvamento cria a avaliação no servidor). */
export const saveExternalDraft = async (
  target: ExternalTargetRef,
  input: { sections: FormSection[]; responses: FormResponses; scoringData?: FormScoringData; seed?: ExternalTargetBundle["evaluation"] },
) => {
  const key = syncKey(target);
  const answers = formResponsesToEvaluationAnswers(input.sections, input.responses, input.scoringData, getKnownAnsweredIds(key, input.seed?.answers));
  if (answers.length === 0) return;
  await makeRequest<Response<unknown>>({
    endpoint: PUBLIC_EVALUATION_ENDPOINTS.TARGET(target.token, target.projectId, target.formId),
    method: "PATCH",
    data: { answers },
  });
  rememberSavedAnswers(key, answers);
};

export const submitExternalEvaluation = async (
  target: ExternalTargetRef,
  input: {
    sections: FormSection[];
    responses: FormResponses;
    scoringData?: FormScoringData;
    generalFeedback?: string;
    finalGrade?: number;
    seed?: ExternalTargetBundle["evaluation"];
  },
): Promise<ExternalSubmitResult> => {
  const key = syncKey(target);
  const answers = formResponsesToEvaluationAnswers(input.sections, input.responses, input.scoringData, getKnownAnsweredIds(key, input.seed?.answers));
  const response = await makeRequest<Response<ExternalSubmitResult>>({
    endpoint: PUBLIC_EVALUATION_ENDPOINTS.SUBMIT(target.token, target.projectId, target.formId),
    method: "PATCH",
    data: { answers, generalFeedback: input.generalFeedback, finalGrade: input.finalGrade },
  });
  rememberSavedAnswers(key, answers);
  if (!response.data) throw new Error("Não foi possível enviar a avaliação.");
  return response.data;
};
