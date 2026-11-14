import { LuUserX } from "react-icons/lu";
import { useManageEvaluation, type ManageEvaluationAction } from "@/features/evaluations/services/useManageEvaluation.api";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

const OPEN = ["scheduled", "available", "overdue", "in_progress"];

/**
 * "Não compareceu" pelo PRÓPRIO avaliador, na tela da avaliação: marca (enquanto ele pode responder — `edit.allowed`)
 * e desfaz o que ele marcou (`viewer.canUndoNoShow`, até o fim da sessão). Só a avaliação dele muda; a gestão é avisada.
 * Renderize `dialogs` no componente que usa o hook.
 */
export function useSelfNoShow(bundle: EvaluationDetailBundle) {
  const { evaluation, event, project, viewer } = bundle;
  const { run, isPending } = useManageEvaluation();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const isEventEvaluation = !!event && !bundle.presentation && event.status === "in_progress";
  const canMark = isEventEvaluation && viewer.isEvaluator && !!bundle.edit?.allowed && OPEN.includes(evaluation.status);
  const canUndo = isEventEvaluation && viewer.isEvaluator && evaluation.status === "no_show" && !!viewer.canUndoNoShow;

  const call = async (action: ManageEvaluationAction, message: string) => {
    try {
      await run({ action, evaluationId: evaluation.id, eventId: event?.id, projectId: project.id });
      requestToastService.success(message);
    } catch (err) {
      requestToastService.error(stripApiErrorPrefix(getRequestErrorMessage(err)) || "Não foi possível concluir a ação.");
    }
  };

  const markNoShow = () =>
    confirmAndRun(() => call("no-show", "Marcado como não compareceu. A organização foi avisada."), {
      title: "O grupo não compareceu?",
      description: `Sua avaliação de ${project.name} é encerrada${
        evaluation.status === "in_progress" ? " (as respostas ficam guardadas, mas não contam)" : ""
      } e a organização é avisada. Se o grupo chegar, você pode desfazer até o fim da sessão.`,
      confirmText: "Marcar não compareceu",
      icon: LuUserX,
      danger: true,
      keepOpenWhileRunning: true,
    });

  const undoNoShow = () => call("undo-no-show", "A avaliação voltou a ficar disponível.");

  const dialogs = <ConfirmationFloatingPanel {...confirmationProps} />;

  return { canMark, canUndo, markNoShow, undoNoShow, isPending, dialogs };
}
