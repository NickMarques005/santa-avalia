import { useCallback, useMemo, useState } from "react";
import { useManageEvaluation } from "@/features/evaluations/services/useManageEvaluation.api";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import {
  resolveEvaluationOpenTarget,
  type EvaluationItemActionHandlers,
  type EvaluationRowActionType,
} from "../constants/evaluationItem.actions";

type ManageAction = "lock" | "unlock" | "no-show" | "discard" | "restore";

// Ação de gestão → chamada ao backend + mensagem de sucesso. "reopen"/"backToAvailable"/"unlock" são o mesmo `unlock`
// com textos diferentes; "discard" não está aqui porque pede o motivo antes (ver painel de descarte).
const DIRECT_ACTIONS: Partial<Record<EvaluationRowActionType, { action: ManageAction; message: string }>> = {
  restore: { action: "restore", message: "A avaliação voltou para a nota consolidada." },
  reopen: { action: "unlock", message: "A avaliação foi reaberta — a nota some até o novo envio." },
  backToAvailable: { action: "unlock", message: "A avaliação voltou a ficar disponível." },
  unlock: { action: "unlock", message: "A edição foi desbloqueada." },
  lock: { action: "lock", message: "A edição foi bloqueada." },
  noShow: { action: "no-show", message: "Marcada como não compareceu." },
};

// Ações das linhas/cards de avaliação do evento: abrir os resultados e as ações de gestão (bloquear, reabrir, marcar
// não compareceu, descartar/restaurar da consolidação).
export function useEventEvaluationActions(eventId: string | null) {
  const { run: manageEvaluation } = useManageEvaluation();
  const { navigateToEvaluationResults, navigateToViewEvaluation, navigateToMakeEvaluation } = useEvaluationNavigation();
  const { user } = useUser();

  const [discardTarget, setDiscardTarget] = useState<BaseEvaluationItem | null>(null);
  const [discardReason, setDiscardReason] = useState("");

  const runAction = useCallback(
    async (evaluation: BaseEvaluationItem, action: ManageAction, successMessage: string, reason?: string) => {
      try {
        await manageEvaluation({
          action,
          evaluationId: evaluation.id,
          eventId,
          projectId: evaluation.projectId,
          reason,
        });
        requestToastService.success(successMessage);
      } catch (err) {
        requestToastService.error(
          stripApiErrorPrefix(getRequestErrorMessage(err)) || "Não foi possível concluir a ação.",
        );
      }
    },
    [manageEvaluation, eventId],
  );

  const handleEvaluationAction = useCallback(
    (action: EvaluationRowActionType, evaluation: BaseEvaluationItem) => {
      if (action === "view") return navigateToViewEvaluation(evaluation.id);
      if (action === "results") return navigateToEvaluationResults(evaluation.id);
      if (action === "discard") {
        setDiscardReason("");
        setDiscardTarget(evaluation);
        return;
      }
      const direct = DIRECT_ACTIONS[action];
      if (direct) void runAction(evaluation, direct.action, direct.message);
    },
    [navigateToViewEvaluation, navigateToEvaluationResults, runAction],
  );

  const confirmDiscard = useCallback(async () => {
    if (!discardTarget) return;
    const target = discardTarget;
    setDiscardTarget(null);
    await runAction(target, "discard", "A avaliação saiu da nota consolidada.", discardReason);
  }, [discardTarget, discardReason, runAction]);

  const actionHandlers = useMemo<EvaluationItemActionHandlers>(
    () => ({
      // Clicar no card: minha avaliação aberta → avaliar; minha já enviada → minha resposta; as demais → resultados
      // (consolidação). "Ver avaliação" do menu continua abrindo as respostas.
      onOpenEvaluation: (evaluation) => {
        const target = resolveEvaluationOpenTarget(evaluation, user?.id);
        if (target === "make") return navigateToMakeEvaluation(evaluation.id);
        if (target === "view") return navigateToViewEvaluation(evaluation.id);
        return navigateToEvaluationResults(evaluation.id);
      },
      onEvaluationAction: handleEvaluationAction,
    }),
    [user?.id, navigateToMakeEvaluation, navigateToViewEvaluation, navigateToEvaluationResults, handleEvaluationAction],
  );

  return {
    actionHandlers,
    discardPanelProps: {
      isOpen: discardTarget !== null,
      evaluatorName: discardTarget?.evaluator.name,
      reason: discardReason,
      onReasonChange: setDiscardReason,
      onClose: () => setDiscardTarget(null),
      onConfirm: confirmDiscard,
    },
  };
}
