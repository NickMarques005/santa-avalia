import React, { useState } from "react";
import { LuUndo2, LuUserX } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useSelfNoShow } from "@/features/evaluations/hooks/useSelfNoShow";
import { useManageEvaluation, type ManageEvaluationAction } from "@/features/evaluations/services/useManageEvaluation.api";
import { ReopenEvaluationPanel } from "@/features/evaluations/components/_shared/ReopenEvaluationPanel";
import DiscardEvaluationPanel from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/components/DiscardEvaluationPanel";
import {
  getEvaluationManageActions,
  type EvaluationRowActionType,
} from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import { isEventFinished } from "@/features/events/types/event.structure.types";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import { manageSuccessMessage, UNLOCKED_MESSAGE } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

const DIRECT: Partial<Record<EvaluationRowActionType, { action: ManageEvaluationAction; message: string }>> = {
  lock: { action: "lock", message: "As respostas foram bloqueadas." },
  unlock: { action: "unlock", message: UNLOCKED_MESSAGE },
  backToAvailable: { action: "unlock", message: "A avaliação voltou a ficar disponível." },
  noShow: { action: "no-show", message: "Marcada como não compareceu." },
  restore: { action: "restore", message: "A avaliação voltou para a nota consolidada." },
};

// Avaliador sem gestão: "Opções ▾" só com o "não compareceu" da própria avaliação (marcar / desfazer o que ele marcou).
// "Gerenciar ▾" da tela da avaliação — só gestão. Mesmas ações (e regras) das listas: evento em andamento → todas;
// evento terminado → só descartar/restaurar (o backend ainda aceita até os resultados serem publicados).
const EvaluationManageMenu: React.FC<{ bundle: EvaluationDetailBundle }> = ({ bundle }) => {
  const { evaluation, event, project } = bundle;
  const { run: manageEvaluation, isPending } = useManageEvaluation();
  const [reopenOpen, setReopenOpen] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [discardReason, setDiscardReason] = useState("");
  const selfNoShow = useSelfNoShow(bundle);

  if (!bundle.viewer.canManage || !event) {
    const selfActions = [
      ...(selfNoShow.canMark
        ? [{ label: "Marcar não compareceu", value: "noShow" as const, icon: LuUserX, variant: "danger" as const }]
        : []),
      ...(selfNoShow.canUndo ? [{ label: "O grupo chegou? Voltar a avaliar", value: "undoNoShow" as const, icon: LuUndo2 }] : []),
    ];
    if (selfActions.length === 0) return null;
    return (
      <>
        <ActionDropdown
          label="Opções"
          buttonVariant="outline"
          buttonScheme="neutral"
          ariaLabel="Opções da avaliação"
          disabled={selfNoShow.isPending}
          actions={selfActions}
          onSelect={(value) => void (value === "noShow" ? selfNoShow.markNoShow() : selfNoShow.undoNoShow())}
          dropdownMaxWidth={400}
        />
        {selfNoShow.dialogs}
      </>
    );
  }
  const evaluatorName =
    bundle.assignedEvaluators.find((e) => e.userId === evaluation.evaluatorId)?.name ??
    (evaluation.external ? `${evaluation.external.name} (externo)` : undefined);
  const all = getEvaluationManageActions(evaluation);
  const actions =
    event.status === "in_progress"
      ? all
      : isEventFinished(event.status)
        ? all.filter((a) => a.value === "discard" || a.value === "restore")
        : [];
  if (actions.length === 0) return null;

  const run = async (action: ManageEvaluationAction, message: string, reason?: string) => {
    try {
      const response = await manageEvaluation({ action, evaluationId: evaluation.id, eventId: event.id, projectId: project.id, reason });
      requestToastService.success(manageSuccessMessage(message, [response]));
    } catch (err) {
      requestToastService.error(stripApiErrorPrefix(getRequestErrorMessage(err)) || "Não foi possível concluir a ação.");
    }
  };

  const handleSelect = (value: EvaluationRowActionType) => {
    if (value === "reopen") return setReopenOpen(true);
    if (value === "discard") {
      setDiscardReason("");
      return setDiscardOpen(true);
    }
    const direct = DIRECT[value];
    if (direct) void run(direct.action, direct.message);
  };

  return (
    <>
      <ActionDropdown
        label="Gerenciar"
        buttonVariant="outline"
        buttonScheme="neutral"
        ariaLabel="Gerenciar avaliação"
        disabled={isPending}
        actions={actions}
        onSelect={handleSelect}
        dropdownMaxWidth={400}
      />
      <ReopenEvaluationPanel
        target={reopenOpen ? { id: evaluation.id, eventId: event.id, projectId: project.id, evaluatorName } : null}
        onClose={() => setReopenOpen(false)}
      />
      <DiscardEvaluationPanel
        isOpen={discardOpen}
        evaluatorName={evaluatorName}
        reason={discardReason}
        onReasonChange={setDiscardReason}
        onClose={() => setDiscardOpen(false)}
        onConfirm={() => {
          setDiscardOpen(false);
          return run("discard", "A avaliação saiu da nota consolidada.", discardReason);
        }}
      />
    </>
  );
};

export default EvaluationManageMenu;
