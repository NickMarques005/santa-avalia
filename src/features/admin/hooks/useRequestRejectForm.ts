import { useState } from "react";

interface UseRequestRejectFormOptions {
  onConfirm: (reason: string) => void | Promise<void>;
  onCancel?: () => void;
}

interface UseRequestRejectFormReturn {
  isOpen: boolean;
  reason: string;
  error: string;
  open: () => void;
  cancel: () => void;
  setReason: (value: string) => void;
  submit: () => Promise<void>;
}

export const useRequestRejectForm = ({
  onConfirm,
  onCancel,
}: UseRequestRejectFormOptions): UseRequestRejectFormReturn => {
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