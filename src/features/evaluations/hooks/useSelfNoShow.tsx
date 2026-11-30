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
 * "Não compareceu" na tela da avaliação: o PRÓPRIO avaliador marca enquanto pode responder (`edit.allowed`) e desfaz o
 * que marcou (`viewer.canUndoNoShow`). Evento: desfazer até o fim da sessão (a gestão usa o "Gerenciar"). Apresentação:
 * enquanto ela estiver em andamento, e quem gerencia a apresentação também marca/desfaz a avaliação de outro.
 * Só a avaliação marcada muda. Renderize `dialogs` no componente que usa o hook.
 */
export function useSelfNoShow(bundle: EvaluationDetailBundle) {
  const { evaluation, event, project, viewer, presentation } = bundle;
  const { run, isPending } = useManageEvaluation();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const isPresentation = presentation?.status === "in_progress";
  const inProgress = isPresentation || (!!event && !presentation && event.status === "in_progress");
  const managesPresentation = isPresentation && viewer.canManage;
  const isOpen = OPEN.includes(evaluation.status);
  const canMark = inProgress && isOpen && (managesPresentation || (viewer.isEvaluator && !!bundle.edit?.allowed));
  const canUndo = inProgress && evaluation.status === "no_show" && !!viewer.canUndoNoShow;
  const undoWindow = isPresentation ? "enquanto a apresentação estiver em andamento" : "até o fim da sessão";

  const call = async (action: ManageEvaluationAction, message: string) => {
    try {
      await run({ action, evaluationId: evaluation.id, eventId: event?.id, projectId: project.id });
      requestToastService.success(message);
    } catch (err) {
      requestToastService.error(stripApiErrorPrefix(getRequestErrorMessage(err)) || "Não foi possível concluir a ação.");
    }
  };

  const markNoShow = () =>
    confirmAndRun(
      () => call("no-show", viewer.isEvaluator ? "Marcado como não compareceu. A organização foi avisada." : "Marcada como não compareceu."),
      {
        title: "O grupo não compareceu?",
        description: `${viewer.isEvaluator ? "Sua avaliação" : "A avaliação"} de ${project.name} é encerrada${
          evaluation.status === "in_progress" ? " (as respostas ficam guardadas, mas não contam)" : ""
        }${viewer.isEvaluator ? " e a organização é avisada" : ""}. Se o grupo chegar, dá para desfazer ${undoWindow}.`,
        confirmText: "Marcar não compareceu",
        icon: LuUserX,
        danger: true,
        keepOpenWhileRunning: true,
      },
    );

  const undoNoShow = () => call("undo-no-show", "A avaliação voltou a ficar disponível.");

  const dialogs = <ConfirmationFloatingPanel {...confirmationProps} />;

  return { canMark, canUndo, undoWindow, markNoShow, undoNoShow, isPending, dialogs };
}
