import { LuChartColumn, LuEye, LuLock, LuLockOpen, LuUndo2, LuUserX, LuX } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";

export type EvaluationRowActionType =
  | "view"
  | "results"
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

// Mesmas regras do menu antigo da página: concluída → descartar/restaurar e reabrir; não compareceu → voltar a disponível;
// em curso → bloquear/desbloquear a edição e marcar não compareceu; "não avaliada" fica só com ver/resultados.
export function getEvaluationItemActions(evaluation: BaseEvaluationItem): ActionDropdownOption<EvaluationRowActionType>[] {
  const actions: ActionDropdownOption<EvaluationRowActionType>[] = [
    { label: "Ver avaliação", value: "view", icon: LuEye },
    { label: "Ver resultados", value: "results", icon: LuChartColumn },
  ];

  if (evaluation.status === "completed") {
    actions.push(
      evaluation.discarded
        ? { label: "Restaurar na consolidação", value: "restore", icon: LuUndo2 }
        : { label: "Descartar da consolidação", value: "discard", icon: LuX, variant: "danger" },
      { label: "Reabrir para edição", value: "reopen", icon: LuLockOpen },
    );
  } else if (evaluation.status === "no_show") {
    actions.push({ label: "Voltar a disponível", value: "backToAvailable", icon: LuLockOpen });
  } else if (!TERMINAL_STATUSES.has(evaluation.status)) {
    actions.push(
      evaluation.lockedAt
        ? { label: "Desbloquear edição", value: "unlock", icon: LuLockOpen }
        : { label: "Bloquear edição", value: "lock", icon: LuLock },
      { label: "Marcar não compareceu", value: "noShow", icon: LuUserX, variant: "danger" },
    );
  }

  return actions;
}

export function handleEvaluationItemAction(
  action: EvaluationRowActionType,
  evaluation: BaseEvaluationItem,
  handlers?: EvaluationItemActionHandlers,
) {
  handlers?.onEvaluationAction?.(action, evaluation);
}
