import type { QueryClient } from "@tanstack/react-query";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import type { EvaluationDetailBundle, EvaluationEditState } from "@/features/evaluations/types/evaluation.detail.types";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";

// Recusas do servidor que significam "esta avaliação não pode ser editada/enviada AGORA" — a página fecha em
// somente-leitura com a causa (em vez de errar a cada autosave). Mesmos códigos de `resolveEvaluationEditBlock`.
const EDIT_BLOCK_CODES: ReadonlySet<string> = new Set([
  "EVENT_ALREADY_FINISHED",
  "EVENT_ARCHIVED",
  "EVENT_NOT_IN_PROGRESS",
  "EVALUATOR_NOT_EVENT_MEMBER",
  "EVALUATION_NOT_EDITABLE",
  "EVALUATION_DISCARDED",
  "EVALUATION_LOCKED",
  "EVALUATION_OUTSIDE_SESSION",
]);

/** A organização publicou uma revisão do formulário depois que a tela o carregou (autosave/envio recusados). */
export function isFormRevisionChanged(error: unknown): boolean {
  return error instanceof DefaultRequestError && error.code === "FORM_REVISION_CHANGED";
}

export function isEditBlockCode(code: unknown): code is string {
  return typeof code === "string" && EDIT_BLOCK_CODES.has(code);
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Erro de autosave/envio → estado de edição bloqueado (`null` = erro de outra natureza: rede, validação…). */
export function editStateFromError(error: unknown): EvaluationEditState | null {
  if (!(error instanceof DefaultRequestError) || !isEditBlockCode(error.code)) return null;
  return {
    allowed: false,
    code: error.code,
    message: stripApiErrorPrefix(error.message) || null,
    details: isRecord(error.data) ? error.data : null,
  };
}

type DetailCache = Response<EvaluationDetailBundle> | undefined;

/** Aplica no cache do detalhe um estado de edição novo (mantém a identidade do cache se nada mudou). */
export function patchEditStateInCache(
  queryClient: QueryClient,
  evaluationId: string,
  edit: EvaluationEditState,
  evaluationPatch?: Partial<EvaluationDetailBundle["evaluation"]>,
): void {
  queryClient.setQueryData<DetailCache>([...evaluationDetailKey(evaluationId)], (old) => {
    if (!old?.data) return old;
    const current = old.data.edit;
    const sameEdit = current && !current.allowed && current.code === edit.code && current.message === edit.message;
    if (sameEdit && !evaluationPatch) return old;
    return { ...old, data: { ...old.data, edit, evaluation: evaluationPatch ? { ...old.data.evaluation, ...evaluationPatch } : old.data.evaluation } };
  });
}

/** Se o erro for um bloqueio de edição, fecha a página em somente-leitura; devolve se aplicou. */
export function applyEditBlockFromError(queryClient: QueryClient, evaluationId: string, error: unknown): boolean {
  const edit = editStateFromError(error);
  if (!edit) return false;
  patchEditStateInCache(queryClient, evaluationId, edit);
  return true;
}

/**
 * Só o bloqueio MANUAL sai pelo "Desbloquear" (o servidor recusa os outros): a pausa da revisão do form sai ao
 * publicar/descartar a revisão; a retirada do projeto, ao republicá-lo.
 */
export const isManuallyUnlockable = (evaluation: { lockedAt?: unknown; lockReason?: unknown }): boolean =>
  !!evaluation.lockedAt && evaluation.lockReason !== "form_revision" && evaluation.lockReason !== "project_unpublished";

export const UNLOCKED_MESSAGE = "As respostas foram desbloqueadas.";

/**
 * Toast de sucesso de uma ação de gestão. Se o servidor devolveu a avaliação na pausa da revisão do form (desbloqueio
 * manual, reabrir ou voltar a disponível com a revisão pausando), o texto diz que ela segue pausada.
 */
export function manageSuccessMessage(message: string, responses: ({ data?: { lockReason?: unknown } | null } | undefined)[]): string {
  if (!responses.some((response) => response?.data?.lockReason === "form_revision")) return message;
  return message === UNLOCKED_MESSAGE
    ? "Bloqueio manual removido — a avaliação segue pausada pela revisão do formulário."
    : `${message} As respostas ficam pausadas até a revisão do formulário ser publicada ou descartada.`;
}

/** Por que o "Desbloquear" está indisponível (null = disponível ou sem bloqueio). */
export function unlockBlockedHint(reason: unknown): string | null {
  if (reason === "form_revision") return "O formulário está em revisão — as respostas voltam ao publicar ou descartar a revisão.";
  if (reason === "project_unpublished") return "O projeto foi retirado do evento — republique o projeto para liberar.";
  return null;
}

/** Título curto do bloqueio por origem (ver `EvaluationLockReason`). */
export function lockReasonTitle(reason: unknown): string {
  if (reason === "form_revision") return "Formulário em ajuste";
  if (reason === "project_unpublished") return "Projeto retirado do evento";
  return "Respostas bloqueadas";
}

/** Título curto do aviso de somente-leitura, por causa (`details.lockReason` separa a pausa da revisão do form). */
export function editBlockTitle(code: string | null | undefined, details?: Record<string, unknown> | null): string {
  switch (code) {
    case "EVALUATION_LOCKED":
      return lockReasonTitle(details?.lockReason);
    case "EVALUATION_NOT_EDITABLE":
      return "Avaliação finalizada";
    case "EVALUATION_DISCARDED":
      return "Avaliação descartada";
    case "EVALUATION_OUTSIDE_SESSION":
      return "Fora do horário da sessão";
    case "EVENT_ALREADY_FINISHED":
    case "EVENT_ARCHIVED":
      return "Evento encerrado";
    case "EVENT_NOT_IN_PROGRESS":
      return "Evento ainda não começou";
    case "EVALUATOR_NOT_EVENT_MEMBER":
      return "Você saiu do evento";
    case "PRESENTATION_PROJECT_NOT_RELEASED":
      return "Aguardando a vez do projeto";
    case "PRESENTATION_NOT_STARTED":
      return "Apresentação ainda não começou";
    case "PRESENTATION_FINISHED":
      return "Apresentação encerrada";
    case "EVALUATOR_NOT_PRESENTATION_MEMBER":
      return "Você saiu da apresentação";
    default:
      return "Avaliação somente leitura";
  }
}
