import { useState, useCallback, useMemo } from "react";
import { FormSection } from "@/shared/types/features/form/form.types";
import { SelectedBuilderItem } from "@/shared/types/features/builder/form-builder-selection.types";

export interface MoveToSectionHookParams {
  moveContentToSection: (
    itemId: string,
    targetSectionId: string,
    targetOrder?: number
  ) => void;
  moveMultipleContentsToSection: (
    itemIds: string[],
    targetSectionId: string
  ) => void;
  sections: FormSection[];
  editSelectedItems: SelectedBuilderItem[];
  selectedItem: SelectedBuilderItem | null;
}

export interface MoveToSectionHookReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  moveToSection: (targetSectionId: string) => void;
  sections: Array<{ id: string; title: string }>;
  selectedSection: {
    id: string | null;
    hasSelected: boolean;
  };
  moveToSelectedSection: (item: SelectedBuilderItem) => void;
  // Informações sobre os itens que serão movidos
  itemsToMove: SelectedBuilderItem[];
  hasItemsToMove: boolean;
  canMoveToSection: (targetSectionId: string) => boolean;
  hasEditSectionSelected: boolean;
}

/**
 * Hook para gerenciar a funcionalidade de mover itens para outra seção
 */
export const useMoveToSection = ({
  moveContentToSection,
  moveMultipleContentsToSection,
  sections,
  editSelectedItems,
  selectedItem,
}: MoveToSectionHookParams): MoveToSectionHookReturn => {
  const [isOpen, setIsOpen] = useState(false);

  const hasEditSectionSelected = useMemo(() => {
    return editSelectedItems.some((item) => item.type === "section");
  }, [editSelectedItems]);

  // Determina quais itens serão movidos
  const itemsToMove = useMemo(() => {
    // Se há múltiplos itens selecionados, usa eles
    if (editSelectedItems.length > 0) {
      // Filtra apenas conteúdos (não seções)
      return editSelectedItems.filter((item) => item.type !== "section");
    }

    // Se há apenas um item selecionado (selectedItem), usa ele
    if (selectedItem && selectedItem.type !== "section") {
      return [selectedItem];
    }

    return [];
  }, [editSelectedItems, selectedItem]);

  const hasItemsToMove = itemsToMove.length > 0;

  // Mapeia seções para formato usado no painel
  const mappedSections = useMemo(
    () =>
      sections.map((s) => ({
        id: s.id,
        title: s.title || "Sem título",
      })),
    [sections]
  );

  // Encontra a seção selecionada se houver apenas um item selecionado
  const selectedSection = useMemo(() => {
    if (selectedItem && selectedItem.type === "section") {
      return {
        id: selectedItem.id,
        hasSelected: true,
      };
    }

    return {
      id: null,
      hasSelected: false,
    };
  }, [selectedItem]);

  // Verifica se é possível mover para uma seção específica
  const canMoveToSection = useCallback(
    (targetSectionId: string) => {
      return sections.some((s) => s.id === targetSectionId);
    },
    [sections]
  );

  // Abre o painel de seleção de seção
  const open = useCallback(() => {
    if (!hasItemsToMove) {
      console.warn("Não há itens para mover");
      return;
    }
    setIsOpen(true);
  }, [hasItemsToMove]);

  // Fecha o painel
  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Move itens para uma seção específica
  const moveToSection = useCallback(
    (targetSectionId: string) => {
      if (!canMoveToSection(targetSectionId)) {
        console.warn(`Seção de destino não encontrada: ${targetSectionId}`);
        return;
      }

      if (itemsToMove.length === 0) {
        console.warn("Não há itens para mover");
        return;
      }

      // Se há múltiplos itens, usa a função de mover múltiplos
      if (itemsToMove.length > 1) {
        const itemIds = itemsToMove.map((item) => item.id);
        moveMultipleContentsToSection(itemIds, targetSectionId);
      } else {
        // Se há apenas um item, usa a função de mover único
        moveContentToSection(itemsToMove[0].id, targetSectionId);
      }

      console.log(
        `Moveu ${itemsToMove.length} item(s) para seção: ${targetSectionId}`
      );

      // Fecha o painel após mover
      close();
    },
    [
      itemsToMove,
      moveContentToSection,
      moveMultipleContentsToSection,
      canMoveToSection,
      close,
    ]
  );

  // Move para a seção que já está selecionada (atalho rápido)
  const moveToSelectedSection = useCallback(
    (item: SelectedBuilderItem) => {
      if (!selectedSection.hasSelected || !selectedSection.id) {
        console.warn("Não há seção selecionada para mover o item");
        return;
      }

      if (itemsToMove.length === 0) {
        console.warn("Não há itens para mover");
        return;
      }

      // Move o item para a seção selecionada
      // Se há múltiplos itens, usa a função de mover múltiplos
      if (itemsToMove.length > 1) {
        const itemIds = itemsToMove.map((item) => item.id);
        moveMultipleContentsToSection(itemIds, selectedSection.id);
      } else {
        // Se há apenas um item, usa a função de mover único
        moveContentToSection(itemsToMove[0].id, selectedSection.id);
      }

      console.log(
        `Moveu item ${item.id} para seção selecionada: ${selectedSection.id}`
      );
    },
    [selectedSection, moveContentToSection, moveMultipleContentsToSection, itemsToMove]
  );

  return {
    isOpen,
    open,
    close,
    moveToSection,
    sections: mappedSections,
    selectedSection,
    moveToSelectedSection,
    itemsToMove,
    hasItemsToMove,
    canMoveToSection,
    hasEditSectionSelected,
  };
};
