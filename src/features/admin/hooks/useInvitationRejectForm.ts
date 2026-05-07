import { useState } from "react";

interface UseInvitationRejectFormOptions {
  onConfirm: (reason: string) => void | Promise<void>;
  onCancel?: () => void;
}

interface UseInvitationRejectFormReturn {
  isOpen: boolean;
  reason: string;
  error: string;
  open: () => void;
  cancel: () => void;
  setReason: (value: string) => void;
  submit: () => Promise<void>;
}

export const useInvitationRejectForm = ({
  onConfirm,
  onCancel,
}: UseInvitationRejectFormOptions): UseInvitationRejectFormReturn => {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReasonState] = useState("");
  const [error, setError] = useState("");

  const open = () => {
    setIsOpen(true);
    setReasonState("");
    setError("");
  };

  const cancel = () => {
    setIsOpen(false);
    setReasonState("");
    setError("");
    onCancel?.();
  };

  const setReason = (value: string) => {
    setReasonState(value);
    if (error) setError("");
  };

  const submit = async () => {
    if (!reason.trim()) {
      setError("O motivo da rejeição é obrigatório.");
      return;
    }

    await onConfirm(reason.trim());

    // Reseta apenas em caso de sucesso — se onConfirm lançar, o formulário permanece aberto
    setIsOpen(false);
    setReasonState("");
    setError("");
  };

  return { isOpen, reason, error, open, cancel, setReason, submit };
};