import { useState, useEffect } from "react";

interface UseInlineEditableFieldOptions {
  value: string;
  onApply: (value: string) => void;
  trim?: boolean;
  allowEmpty?: boolean;
}

export function useInlineEditableField({
  value,
  onApply,
  trim = true,
  allowEmpty = false,
}: UseInlineEditableFieldOptions) {
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    if (!isEditing) {
      setLocalValue(value);
    }
  }, [value, isEditing]);

  /**
   * Aplica o valor editado
   * - Valida se mudou realmente
   * - Chama onApply apenas se houver mudança
   * - Fecha modo de edição
   */
  const apply = () => {
    const next = trim ? localValue.trim() : localValue;

    if (!allowEmpty && !next) {
      setLocalValue(value);
      setIsEditing(false);
      return;
    }

    if (next !== value) {
      onApply(next);
    }

    setIsEditing(false);
  };

  // Cancela a edição e reverte para o valor original
  const cancel = () => {
    setLocalValue(value);
    setIsEditing(false);
  };

  /**
   * Handler para teclas especiais
   * - Enter: aplica o valor
   * - Escape: cancela a edição
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      apply();
    }

    if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    }
  };

  return {
    isEditing,
    value: localValue,
    setValue: setLocalValue,
    startEditing: () => setIsEditing(true),
    apply,
    cancel,
    handleKeyDown,
    handleBlur: apply,
  };
}