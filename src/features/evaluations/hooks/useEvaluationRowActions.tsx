import { useState } from "react";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useManageEvaluation } from "@/features/evaluations/services/useManageEvaluation.api";
import {
  ReopenEvaluationPanel,
  type ReopenEvaluationTarget,
} from "@/features/evaluations/components/_shared/ReopenEvaluationPanel";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import { isManuallyUnlockable, manageSuccessMessage, UNLOCKED_MESSAGE } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import { getLockConfirmOptions, getNoShowConfirmOptions } from "@/features/evaluations/helpers/evaluationLockConfirm.helpers";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import type { EvaluationRowActionType } from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import type { LiveEvaluationSummary } from "@/features/events/types/event.live.evaluation.types";

// O mínimo de uma avaliação para as ações de linha (live e "Disponíveis para avaliar").
export type RowActionEvaluation = Pick<LiveEvaluationSummary, "id" | "projectId" | "lockedAt"> &
  Partial<Pick<LiveEvaluationSummary, "lockReason">> & { eventId?: string | null };

// Ação de gestão → endpoint + quais avaliações do conjunto ela atinge + mensagem. "Voltar a disponível" é o `unlock`
// de uma "não compareceu"; reabrir (também `unlock`) passa pelo painel com motivo.
const MANAGE_ACTIONS = {
  lock: { api: "lock", applies: (e: RowActionEvaluation) => !e.lockedAt, message: "Respostas bloqueadas." },
  unlock: { api: "unlock", applies: isManuallyUnlockable, message: UNLOCKED_MESSAGE },
  noShow: { api: "no-show", applies: () => true, message: "Marcado como não compareceu." },
  backToAvailable: { api: "unlock", applies: () => true, message: "A avaliação voltou a ficar disponível." },
} as const;

/**
 * Ações de uma linha de avaliação (ver respostas/resultados + gestão: bloquear, desbloquear, reabrir, não compareceu,
 * voltar a disponível), com as confirmações e o painel de reabrir. Fonte única para o live (EvaluationListItem) e para
 * "Disponíveis para avaliar" — renderize `dialogs` uma vez no componente.
 */
export function useEvaluationRowActions({ canManage, fallbackEventId }: { canManage: boolean; fallbackEventId?: string | null }) {
  const { navigateToViewEvaluation, navigateToEvaluationResults } = useEvaluationNavigation();
  const { run: manageEvaluation, isPending: isManaging } = useManageEvaluation();
  const [reopenTarget, setReopenTarget] = useState<ReopenEvaluationTarget | null>(null);
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const eventIdOf = (evaluation: RowActionEvaluation) => evaluation.eventId ?? fallbackEventId ?? "";

  const runManage = async (action: keyof typeof MANAGE_ACTIONS, evaluations: RowActionEvaluation[]) => {
    const { api, applies, message } = MANAGE_ACTIONS[action];
    const results = await Promise.allSettled(
      evaluations.filter(applies).map((evaluation) =>
        manageEvaluation({ action: api, evaluationId: evaluation.id, eventId: eventIdOf(evaluation), projectId: evaluation.projectId }),
      ),
    );
    const failed = results.filter((result): result is PromiseRejectedResult => result.status === "rejected");
    if (failed.length === 0) {
      const responses = results.map((result) => (result.status === "fulfilled" ? result.value : undefined));
      requestToastService.success(manageSuccessMessage(message, responses));
      return;
    }
    requestToastService.error(
      stripApiErrorPrefix(getRequestErrorMessage(failed[0].reason)) ||
        `Não foi possível concluir a ação em ${failed.length} ${failed.length === 1 ? "avaliação" : "avaliações"}.`,
    );
  };

  const handleAction = (action: EvaluationRowActionType, evaluations: RowActionEvaluation[], evaluatorName?: string) => {
    const [first] = evaluations;
    if (!first) return;
    if (action === "view") return navigateToViewEvaluation(first.id);
    if (action === "results") return navigateToEvaluationResults(first.id);
    if (action === "reopen") {
      return setReopenTarget({ id: first.id, eventId: eventIdOf(first), projectId: first.projectId, evaluatorName });
    }
    if (action === "lock" || action === "unlock") {
      const count = evaluations.filter(MANAGE_ACTIONS[action].applies).length;
      if (count === 0) return;
      void confirmAndRun(
        () => runManage(action, evaluations),
        getLockConfirmOptions(action, count, evaluations.length === 1 ? evaluatorName : undefined),
      );
      return;
    }
    if (action === "noShow") {
      void confirmAndRun(
        () => runManage(action, evaluations),
        getNoShowConfirmOptions(evaluations.length, evaluations.length === 1 ? evaluatorName : undefined),
      );
      return;
    }
    if (action in MANAGE_ACTIONS) void runManage(action as keyof typeof MANAGE_ACTIONS, evaluations);
  };

  // A confirmação fica sempre montada: o chamador pode reusar `confirmAndRun` para uma ação própria (ex.: desistir da vaga).
  const dialogs = (
    <>
      {canManage && <ReopenEvaluationPanel target={reopenTarget} onClose={() => setReopenTarget(null)} />}
      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );

  return { handleAction, isManaging, dialogs, confirmAndRun };
}
