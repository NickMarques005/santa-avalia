import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useManageEvaluation } from "@/features/evaluations/services/useManageEvaluation.api";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import { manageSuccessMessage, UNLOCKED_MESSAGE } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { getLockConfirmOptions, getNoShowConfirmOptions } from "@/features/evaluations/helpers/evaluationLockConfirm.helpers";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { ReopenEvaluationTarget } from "@/features/evaluations/components/_shared/ReopenEvaluationPanel";
import {
  resolveEvaluationOpenTarget,
  type EvaluationItemActionHandlers,
  type EvaluationRowActionType,
} from "../constants/evaluationItem.actions";

type ManageAction = "lock" | "unlock" | "no-show" | "discard" | "restore";

// Ação de gestão → chamada ao backend + mensagem de sucesso. "backToAvailable"/"unlock" são o mesmo `unlock` com textos
// diferentes; "discard" e "reopen" (também `unlock`) não estão aqui porque pedem o motivo antes (painéis próprios).
const DIRECT_ACTIONS: Partial<Record<EvaluationRowActionType, { action: ManageAction; message: string }>> = {
  restore: { action: "restore", message: "A avaliação voltou para a nota consolidada." },
  backToAvailable: { action: "unlock", message: "A avaliação voltou a ficar disponível." },
  unlock: { action: "unlock", message: UNLOCKED_MESSAGE },
  lock: { action: "lock", message: "As respostas foram bloqueadas." },
  noShow: { action: "no-show", message: "Marcada como não compareceu." },
};

// Ações das linhas/cards de avaliação do evento: abrir os resultados e as ações de gestão (bloquear, reabrir, marcar
// não compareceu, descartar/restaurar da consolidação).
export function useEventEvaluationActions(eventId: string | null) {
  const { run: manageEvaluation } = useManageEvaluation();
  const { navigateToEvaluationResults, navigateToViewEvaluation, navigateToMakeEvaluation } = useEvaluationNavigation();
  const { user } = useUser();
  const navigate = useNavigate();

  const [discardTarget, setDiscardTarget] = useState<BaseEvaluationItem | null>(null);
  const [discardReason, setDiscardReason] = useState("");
  const [reopenTarget, setReopenTarget] = useState<ReopenEvaluationTarget | null>(null);
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const runAction = useCallback(
    async (evaluation: BaseEvaluationItem, action: ManageAction, successMessage: string, reason?: string) => {
      try {
        const response = await manageEvaluation({
          action,
          evaluationId: evaluation.id,
          eventId,
          projectId: evaluation.projectId,
          reason,
        });
        requestToastService.success(manageSuccessMessage(successMessage, [response]));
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
      if (action === "form") {
        if (eventId && evaluation.formId) navigate(buildFormDetailPath(eventId, evaluation.formId));
        return;
      }
      if (action === "discard") {
        setDiscardReason("");
        setDiscardTarget(evaluation);
        return;
      }
      if (action === "reopen") {
        setReopenTarget({
          id: evaluation.id,
          eventId,
          projectId: evaluation.projectId,
          evaluatorName: evaluation.evaluator.name,
        });
        return;
      }
      const direct = DIRECT_ACTIONS[action];
      if (!direct) return;
      if (action === "lock" || action === "unlock") {
        void confirmAndRun(
          () => runAction(evaluation, direct.action, direct.message),
          getLockConfirmOptions(action, 1, evaluation.evaluator.name),
        );
        return;
      }
      if (action === "noShow") {
        void confirmAndRun(
          () => runAction(evaluation, direct.action, direct.message),
          getNoShowConfirmOptions(1, evaluation.evaluator.name),
        );
        return;
      }
      void runAction(evaluation, direct.action, direct.message);
    },
    [navigateToViewEvaluation, navigateToEvaluationResults, navigate, runAction, confirmAndRun, eventId],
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
    reopenPanelProps: { target: reopenTarget, onClose: () => setReopenTarget(null) },
    confirmationProps,
  };
}
