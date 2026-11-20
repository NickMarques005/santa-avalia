import { makeRequest } from "@/resources/api/MakeRequest";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { Form, FormSection } from "@/features/form/types/form.types";
import type { FormSettings } from "@/features/form/types/form-settings.types";
import type { FormScoringConfig } from "@/features/form/types/form-scoring.types";

// Revisão do formulário PUBLICADO — ver PLANO_REVISAO_FORM_EM_ANDAMENTO e PLANO_REVISAO_FORM_BIBLIOTECA no backend.
// Funções puras (sem React Query): o builder é um store Zustand e chama direto, como `formBuilder.api.ts`.
// `eventId` null = form da biblioteca (rota `forms/:id/revision`; sem pausa, seções vão pelo PATCH do rascunho).

/**
 * Qual rota de revisão o form usa: o `eventId` (form de evento), `null` (biblioteca) ou `undefined` (sem revisão —
 * cópia de apresentação, que só muda pelos serviços da apresentação).
 */
export const revisionScopeOf = (
  form: { type?: string | null; eventId?: string | null } | null | undefined,
): string | null | undefined => {
  if (form?.type === "event") return form.eventId ?? undefined;
  if (form?.type === "single") return null;
  return undefined;
};

export interface FormRevisionDraft {
  sections: FormSection[];
  scoring: FormScoringConfig | null;
  settings: FormSettings | null;
}

export type FormRevisionBlockCode =
  | "GRADE_MODE_CHANGED"
  | "QUESTION_TYPE_CHANGED"
  | "OPTION_IN_USE_REMOVED"
  | "OTHER_OPTION_IN_USE_REMOVED"
  | "GRID_ITEM_IN_USE_REMOVED"
  | "SCALE_CHANGED_WITH_ANSWERS"
  | "MANUAL_SCORING_CHANGED_WITH_ANSWERS";

export interface FormRevisionBlock {
  code: FormRevisionBlockCode;
  message: string;
  questionId?: string;
  questionTitle?: string;
}

export type FormRevisionChangeKind =
  | "section_added"
  | "section_removed"
  | "section_edited"
  | "question_added"
  | "question_removed"
  | "question_edited"
  | "question_moved"
  | "question_scoring_changed"
  | "scoring_rebalanced"
  | "order_changed"
  | "logic_changed"
  | "content_changed"
  | "max_score_changed"
  | "form_scoring_changed";

export interface FormRevisionChange {
  kind: FormRevisionChangeKind;
  /** Recursos (seção/pergunta) em `**negrito**` — renderizar com MarkupText. */
  title: string;
  sectionId?: string;
  questionId?: string;
  answeredCount?: number;
}

export interface FormRevisionDiff {
  revision: number;
  hasChanges: boolean;
  changes: FormRevisionChange[];
  blocks: FormRevisionBlock[];
  addedQuestionIds: string[];
  removedAnsweredQuestions: { questionId: string; title: string; answeredCount: number }[];
  affectsGrades: boolean;
  // Mensagem da validação de publicação (pergunta mal configurada, lógica quebrada…); null = publicável.
  publishIssue: string | null;
  counts: { completed: number; completedNotDiscarded: number; inProgress: number };
}

export type NewQuestionsPolicy = "not_applicable" | "reopen";

export interface PublishFormRevisionResult {
  form: Form;
  revision: number;
  rescoredCount: number;
  reopenedCount: number;
  notApplicableCount: number;
  unlockedCount: number;
}

const unwrap = <T>(res: Response<T>, fallback: string): T => {
  if (res.data === undefined || res.data === null) throw new Error(res.error || res.message || fallback);
  return res.data;
};

export async function fetchFormRevisionApi(eventId: string | null, formId: string) {
  const res = await makeRequest<Response<{ revision: number; draft: FormRevisionDraft }>>({
    endpoint: FORM_ENDPOINTS.REVISION(eventId, formId),
    method: "GET",
  });
  return unwrap(res, "Não foi possível carregar a revisão do formulário.");
}

export async function fetchFormRevisionDiffApi(eventId: string | null, formId: string) {
  const res = await makeRequest<Response<FormRevisionDiff>>({
    endpoint: FORM_ENDPOINTS.REVISION_DIFF(eventId, formId),
    method: "GET",
  });
  return unwrap(res, "Não foi possível comparar a revisão.");
}

/** Antes de abrir a revisão: avaliações abertas do form que a pausa alcançaria e quantas já estão bloqueadas. */
export interface FormRevisionPausePreview {
  open: number;
  alreadyLocked: number;
}

export async function fetchFormRevisionPausePreviewApi(eventId: string, formId: string) {
  const res = await makeRequest<Response<FormRevisionPausePreview>>({
    endpoint: FORM_ENDPOINTS.REVISION_PAUSE_PREVIEW(eventId, formId),
    method: "GET",
  });
  return unwrap(res, "Não foi possível carregar as avaliações do formulário.");
}

export async function openFormRevisionApi(eventId: string | null, formId: string, pauseResponses: boolean) {
  const res = await makeRequest<Response<{ form: Form; pausedCount: number }>>({
    endpoint: FORM_ENDPOINTS.REVISION(eventId, formId),
    method: "POST",
    data: { pauseResponses },
  });
  return unwrap(res, "Não foi possível abrir a revisão.");
}

export async function patchFormRevisionApi(
  eventId: string | null,
  formId: string,
  // Pontuação/configurações parciais: só os campos alterados (ver revisionDraftSync.helpers). `sections` (inteiras)
  // só no form da biblioteca — no evento vêm pelo Y.Doc.
  payload: { scoring?: Partial<FormScoringConfig>; settings?: Partial<FormSettings>; sections?: FormSection[] },
) {
  const res = await makeRequest<
    Response<{ scoring: FormScoringConfig | null; settings: FormSettings | null; sections?: FormSection[] }>
  >({
    endpoint: FORM_ENDPOINTS.REVISION(eventId, formId),
    method: "PATCH",
    data: payload,
  });
  return unwrap(res, "Não foi possível salvar o rascunho da revisão.");
}

export async function discardFormRevisionApi(eventId: string | null, formId: string) {
  const res = await makeRequest<Response<{ form: Form; unlockedCount: number }>>({
    endpoint: FORM_ENDPOINTS.REVISION(eventId, formId),
    method: "DELETE",
  });
  return unwrap(res, "Não foi possível descartar a revisão.");
}

export async function publishFormRevisionApi(
  eventId: string | null,
  formId: string,
  payload: { newQuestionsPolicy: NewQuestionsPolicy; confirmRemovals: boolean },
) {
  const res = await makeRequest<Response<PublishFormRevisionResult>>({
    endpoint: FORM_ENDPOINTS.REVISION_PUBLISH(eventId, formId),
    method: "POST",
    data: payload,
  });
  return unwrap(res, "Não foi possível publicar a revisão.");
}
