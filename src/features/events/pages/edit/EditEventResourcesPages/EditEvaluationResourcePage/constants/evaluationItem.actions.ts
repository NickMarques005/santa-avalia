import { isManuallyUnlockable, unlockBlockedHint } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import { LuChartColumn, LuEye, LuFileText, LuLock, LuLockOpen, LuUndo2, LuUserX, LuX } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { EvaluationLockReason } from "@/features/evaluations/types/evaluation.types";

export type EvaluationRowActionType =
  | "view"
  | "results"
  | "form"
  | "discard"
  | "restore"
  | "reopen"
  | "lock"
  | "unlock"
  | "noShow"
  | "backToAvailable";

export interface EvaluationItemActionHandlers {
  // Clique no card/linha (avaliar se for minha e estiver aberta; senão os resultados — ver resolveEvaluationOpenTarget).
  onOpenEvaluation?: (evaluation: BaseEvaluationItem) => void;
  // Todas as ações do menu passam por aqui (ver useEventEvaluationActions) — a regra de cada uma é do backend.
  onEvaluationAction?: (action: EvaluationRowActionType, evaluation: BaseEvaluationItem) => void;
  // false = só ver/resultados no menu (lista "Minhas", que não exige canManageEvaluations). Padrão: true.
  canManage?: boolean;
}

const TERMINAL_STATUSES = new Set(["completed", "not_evaluated", "no_show"]);
const ANSWERABLE_STATUSES = new Set(["available", "overdue", "in_progress"]);

// Para onde o clique no card leva: a avaliação é MINHA e posso responder agora → tela de avaliar; minha e já enviada → a
// minha resposta; qualquer outro caso (de outro avaliador, bloqueada, descartada, ainda agendada…) → os resultados.
export type EvaluationOpenTarget = "make" | "view" | "results";

export function resolveEvaluationOpenTarget(evaluation: BaseEvaluationItem, currentUserId?: string): EvaluationOpenTarget {
  if (!currentUserId || evaluation.evaluator.id !== currentUserId) return "results";
  if (evaluation.status === "completed") return "view";
  if (ANSWERABLE_STATUSES.has(evaluation.status) && !evaluation.lockedAt && !evaluation.discarded) return "make";
  return "results";
}

// Fonte única das ações de GESTÃO de uma avaliação (página de edição, live e tela da avaliação) — espelha
// `decideLock/decideUnlock/decideNoShow/decideDiscard` do backend: enviada → reabrir (+ descartar/restaurar);
// não compareceu → voltar a disponível; em curso → bloquear/desbloquear e marcar não compareceu; "não avaliada" → nada.
// Descartada não reabre (restaure antes). `consolidation: false` omite descartar/restaurar (vagas abertas de "Minhas avaliações").
export function getEvaluationManageActions(
  evaluation: Pick<BaseEvaluationItem, "status" | "lockedAt" | "discarded"> & { lockReason?: EvaluationLockReason | null },
  { consolidation = true }: { consolidation?: boolean } = {},
): ActionDropdownOption<EvaluationRowActionType>[] {
  if (evaluation.status === "completed") {
    if (evaluation.discarded) {
      return consolidation ? [{ label: "Restaurar na consolidação", value: "restore", icon: LuUndo2 }] : [];
    }
    return [
      { label: "Reabrir para edição", value: "reopen", icon: LuLockOpen },
      ...(consolidation
        ? [{ label: "Descartar da consolidação", value: "discard" as const, icon: LuX, variant: "danger" as const }]
        : []),
    ];
  }
  if (evaluation.status === "no_show") {
    return [{ label: "Voltar a disponível", value: "backToAvailable", icon: LuLockOpen }];
  }
  if (TERMINAL_STATUSES.has(evaluation.status)) return [];
  return [
    evaluation.lockedAt
      ? isManuallyUnlockable(evaluation)
        ? { label: "Desbloquear respostas", value: "unlock", icon: LuLockOpen }
        : {
            label: "Desbloquear respostas",
            value: "unlock",
            icon: LuLockOpen,
            disabled: true,
            description: unlockBlockedHint(evaluation.lockReason) ?? undefined,
          }
      : { label: "Bloquear respostas", value: "lock", icon: LuLock },
    { label: "Marcar não compareceu", value: "noShow", icon: LuUserX, variant: "danger" },
  ];
}

export function getEvaluationItemActions(
  evaluation: BaseEvaluationItem,
  canManage = true,
): ActionDropdownOption<EvaluationRowActionType>[] {
  return [
    { label: "Ver avaliação", value: "view", icon: LuEye },
    { label: "Ver resultados", value: "results", icon: LuChartColumn },
    // Leva ao detalhe do formulário em Recursos (onde se abre a revisão em rascunho).
    ...(canManage && evaluation.formId ? [{ label: "Ver formulário", value: "form" as const, icon: LuFileText }] : []),
    ...(canManage ? getEvaluationManageActions(evaluation) : []),
  ];
}

export function handleEvaluationItemAction(
  action: EvaluationRowActionType,
  evaluation: BaseEvaluationItem,
  handlers?: EvaluationItemActionHandlers,
) {
  handlers?.onEvaluationAction?.(action, evaluation);
}
