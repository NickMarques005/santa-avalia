import { useState, useEffect, useRef } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderQuestionOptionType, SelectedQuestionOption } from "@/shared/types/features/builder/form-builder-selection.types";

interface UseBuilderChoiceOptionProps {
  id: string;
  label: string;
  questionId?: string;
  optionType?: BuilderQuestionOptionType;
  isEditing: boolean;
  disabled: boolean;
  onStartEdit?: () => void;
  onSaveEdit?: (value: string) => void;
  onCancelEdit?: () => void;
}

export const useBuilderChoiceOption = ({
  id,
  label,
  questionId,
  optionType = "choice",
  isEditing,
  disabled,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}: UseBuilderChoiceOptionProps) => {
  // State local para edição
  const [localValue, setLocalValue] = useState(label);

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Store selectors
  const selectedQuestionOption = useFormBuilderStore(
    (s) => s.ui.selectedQuestionOption,
  );
  const selectQuestionOption = useFormBuilderStore(
    (s) => s.selectQuestionOption,
  );
  const clearQuestionOptionSelection = useFormBuilderStore(
    (s) => s.clearQuestionOptionSelection,
  );

  // Verifica se está selecionada
  const isSelected =
    selectedQuestionOption?.optionId === id &&
    selectedQuestionOption?.questionId === questionId &&
    selectedQuestionOption?.optionType === optionType;

  // Sincroniza valor local quando label externo muda
  useEffect(() => {
    setLocalValue(label);
  }, [label]);

  // Auto-focus no input quando inicia edição
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select(); // Seleciona todo o texto
    }
  }, [isEditing]);

  // Listener para clique fora (desselecionar)
  useEffect(() => {
    if (!isSelected || disabled) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        clearQuestionOptionSelection();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSelected, disabled, clearQuestionOptionSelection]);

  // Handlers
  const handleSave = () => {
    if (localValue.trim() === "") {
      // Se vazio, restaura valor anterior
      setLocalValue(label);
      onCancelEdit?.();
      return;
    }
    onSaveEdit?.(localValue.trim());
  };

  const handleCancel = () => {
    setLocalValue(label);
    onCancelEdit?.();
  };

  /**
   * Clique no container:
   * - Se já está selecionada: inicia edição
   * - Se não está selecionada: seleciona e inicia edição
   */
  const handleContainerClick = (e: React.MouseEvent) => {
    if (disabled || isEditing) return;

    e.preventDefault();
    e.stopPropagation();

    if (!questionId) return;

    // Se já está selecionada, inicia edição
    if (isSelected) {
      onStartEdit?.();
    } else {
      // Seleciona e inicia edição
      const optionData: SelectedQuestionOption = {
        optionId: id,
        questionId,
        optionType,
      };
      selectQuestionOption(optionData);

      // Pequeno delay para garantir que a seleção foi processada
      setTimeout(() => {
        onStartEdit?.();
      }, 0);
    }
  };

  /**
   * Input handlers
   */
  const handleInputChange = (value: string) => {
    setLocalValue(value);
  };

  const handleInputBlur = () => {
    handleSave();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      handleCancel();
    }
  };

  const handleInputClick = (e: React.MouseEvent) => {
    // Previne que o clique no input desselecione a opção
    e.stopPropagation();
  };

  return {
    // State
    localValue,
    isSelected,

    // Refs
    containerRef,
    inputRef,

    // Handlers
    handleContainerClick,
    handleInputChange,
    handleInputBlur,
    handleInputKeyDown,
    handleInputClick,
    handleSave,
    handleCancel,

    // Actions
    clearSelection: clearQuestionOptionSelection,
  };
};
