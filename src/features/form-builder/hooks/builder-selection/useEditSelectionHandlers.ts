import { useCallback } from "react";
import { useFormBuilderEditSelection } from "@/features/form-builder/contexts/FormBuilderEditSelectionContext";
import { useFormBuilderSelection } from "@/features/form-builder/contexts/FormBuilderSelectionContext";
import type { SelectedBuilderItem } from "@/shared/types/features/builder/form-builder-selection.types";

interface UseEditSelectionHandlersProps {
  item: SelectedBuilderItem;
  onSelect?: () => void; // callback original de seleção básica do item (UI)
}

export const useEditSelectionHandlers = ({
  item,
  onSelect,
}: UseEditSelectionHandlersProps) => {
  const {
    selectEditRange,
    toggleEditSelection,
    isEditSelected,
    clearEditSelection,
    selectEditItem,
  } = useFormBuilderEditSelection();

  const { clearSelection: clearUISelection, selectedItem: currentUISelection } =
    useFormBuilderSelection();

  const isSelected = isEditSelected(item.id);

  // Determina se deve preservar UI selection durante edit selection
  const shouldPreserveUISelection = useCallback(() => {
    if (!currentUISelection) return false;

    // Preserva se UI selection é seção e item atual não é seção
    return currentUISelection.type === "section" && item.type !== "section";
  }, [currentUISelection, item.type]);

  // Handler principal de click
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      // Ignora clicks em elementos de formulário
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const isShiftClick = e.shiftKey;
      const isCtrlClick = e.ctrlKey || e.metaKey;

      // Shift+Click: Range Selection
      if (isShiftClick) {
        e.preventDefault();
        e.stopPropagation();

        selectEditRange(item);

        // Limpa UI selection apenas se não for preservável
        if (!shouldPreserveUISelection()) {
          clearUISelection();
        }

        return;
      }

      // Ctrl/Cmd+Click: Toggle Selection
      if (isCtrlClick) {
        e.preventDefault();
        e.stopPropagation();

        toggleEditSelection(item);

        // Limpa UI selection apenas se não for preservável
        if (!shouldPreserveUISelection()) {
          clearUISelection();
        }

        return;
      }

      // Click Normal: UI Selection

      // 1. Limpa edit selection anterior
      clearEditSelection();

      // 2. Ativa UI selection (foco, detalhes, propriedades)
      onSelect?.();

    },
    [
      item,
      selectEditRange,
      toggleEditSelection,
      clearEditSelection,
      clearUISelection,
      onSelect,
      shouldPreserveUISelection,
    ]
  );

  /**
   * Handler de click na área vazia (canvas)
   * Limpa ambas as seleções
   */
  const handleCanvasClick = useCallback(() => {
    clearEditSelection();
    clearUISelection();
  }, [clearEditSelection, clearUISelection]);

  // Handler de context menu
  const handleContextMenu = useCallback(
    () => {
      // Se item não está selecionado, seleciona antes de abrir menu
      if (!isSelected) {
        // Limpa edit selection anterior
        clearEditSelection();

        // Ativa UI selection
        onSelect?.();

        // Adiciona à edit selection
        selectEditItem(item);
      }
    },
    [isSelected, clearEditSelection, onSelect, selectEditItem, item]
  );

  // Verifica se deve mostrar visual de seleção de edição
  const shouldShowEditSelection = isSelected;

  // Verifica se este item é a UI selection ativa
  const isUISelected = currentUISelection?.id === item.id;

  return {
    // Handlers de interação
    handleClick,
    handleCanvasClick,
    handleContextMenu,

    // Estados
    isEditSelected: isSelected,
    isUISelected,
    shouldShowEditSelection,

    hasEditSelection: isSelected,
    hasUISelection: isUISelected,
    isPreservingUISelection: shouldPreserveUISelection(),
  };
};
