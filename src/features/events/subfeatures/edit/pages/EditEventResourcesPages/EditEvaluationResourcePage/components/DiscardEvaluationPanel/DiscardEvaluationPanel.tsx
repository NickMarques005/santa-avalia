import React from "react";
import { LuX } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import FormInputField from "@/shared/components/controls/input/FormInputField";

interface DiscardEvaluationPanelProps {
  isOpen: boolean;
  evaluatorName?: string;
  reason: string;
  onReasonChange: (reason: string) => void;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

// Descartar tira a avaliação da média, do ranking e dos destaques (reversível) — o motivo é opcional e só a organização vê.
const DiscardEvaluationPanel: React.FC<DiscardEvaluationPanelProps> = ({
  isOpen,
  evaluatorName,
  reason,
  onReasonChange,
  onClose,
  onConfirm,
}) => (
  <ConfirmationFloatingPanel
    isOpen={isOpen}
    onClose={onClose}
    onConfirm={onConfirm}
    title="Descartar avaliação?"
    description={`A avaliação de ${evaluatorName ?? "este avaliador"} sai da média, do ranking e dos destaques. Você pode restaurá-la depois.`}
    confirmText="Descartar"
    cancelText="Cancelar"
    icon={LuX}
    danger
  >
    <FormInputField
      id="discard-evaluation-reason"
      value={reason}
      onChange={(event) => onReasonChange(event.target.value)}
      maxLength={500}
      placeholder="Motivo (opcional, só a organização vê)"
      showTitle
      title="Motivo"
    />
  </ConfirmationFloatingPanel>
);

export default DiscardEvaluationPanel;
