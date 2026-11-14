import React, { useState } from "react";
import { LuLockOpen } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { useManageEvaluation } from "@/features/evaluations/services/useManageEvaluation.api";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import { manageSuccessMessage } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";

export interface ReopenEvaluationTarget {
  id: string;
  eventId?: string | null;
  projectId?: string | null;
  evaluatorName?: string;
}

interface ReopenEvaluationPanelProps {
  // null = fechado.
  target: ReopenEvaluationTarget | null;
  onClose: () => void;
}

// Reabrir uma avaliação ENVIADA: volta para "em andamento" com as respostas preservadas; a nota sai da consolidação até
// o novo envio. O motivo (opcional) vai para o avaliador na notificação e no aviso da tela de avaliar.
const ReopenEvaluationPanel: React.FC<ReopenEvaluationPanelProps> = ({ target, onClose }) => {
  const { run: manageEvaluation } = useManageEvaluation();
  const [reason, setReason] = useState("");

  const close = () => {
    setReason("");
    onClose();
  };

  const confirm = async () => {
    if (!target) return;
    const sentReason = reason;
    close();
    try {
      const response = await manageEvaluation({
        action: "unlock",
        evaluationId: target.id,
        eventId: target.eventId,
        projectId: target.projectId,
        reason: sentReason,
      });
      requestToastService.success(manageSuccessMessage("Avaliação reaberta — a nota sai da consolidação até o novo envio.", [response]));
    } catch (err) {
      requestToastService.error(stripApiErrorPrefix(getRequestErrorMessage(err)) || "Não foi possível reabrir a avaliação.");
    }
  };

  return (
    <ConfirmationFloatingPanel
      isOpen={target !== null}
      onClose={close}
      onConfirm={confirm}
      title="Reabrir avaliação?"
      description={`${target?.evaluatorName ? `${target.evaluatorName} poderá` : "O avaliador poderá"} editar as respostas e enviar de novo. As respostas atuais são mantidas; a nota sai da média e do ranking até o novo envio.`}
      confirmText="Reabrir"
      cancelText="Cancelar"
      icon={LuLockOpen}
    >
      <FormInputField
        id="reopen-evaluation-reason"
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        maxLength={500}
        placeholder="Motivo (opcional, o avaliador verá)"
        showTitle
        title="Motivo"
      />
    </ConfirmationFloatingPanel>
  );
};

export default ReopenEvaluationPanel;
