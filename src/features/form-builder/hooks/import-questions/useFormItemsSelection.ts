import { useState, useCallback, useMemo } from "react";
import {
  MappedFormImportableItem,
  isMappedContent,
} from "../../types/builder-form-mapping.types";

/**
 * Hook para gerenciar seleção de itens dos formulários
 * Responsabilidades:
 * - Selecionar/desselecionar itens individuais
 * - Selecionar todos os itens de um formulário
 * - Verificar se item está selecionado
 * - Obter lista de itens selecionados
 */
export const useFormItemsSelection = (
  allMappedItems: MappedFormImportableItem[]
) => {
  const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(
    new Set()
  );

  // Alterna seleção de um item individual
  const toggleItem = useCallback((itemId: string) => {
    setSelectedItemIds((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(itemId)) {
        console.log(`[ItemsSelection] Desmarcando item: ${itemId}`);
        newSet.delete(itemId);
      } else {
        console.log(`[ItemsSelection] Marcando item: ${itemId}`);
        newSet.add(itemId);
      }

      return newSet;
    });
  }, []);

  // Seleciona/ Desseleciona todos os itens de um formulário específico
  const handleSelectAllFromForm = useCallback(
    (formId: string) => {
      const formItems = allMappedItems.filter((item) => item.formId === formId);
      const formItemIds = formItems.map((item) => item.id);

      setSelectedItemIds((prev) => {
        const newSet = new Set(prev);

        // Verifica se todos já estão selecionados
        const allSelected = formItemIds.every((id) => newSet.has(id));

        if (allSelected) {
          // Desmarca todos
          console.log(
            `[ItemsSelection] Desmarcando todos os itens do formulário: ${formId}`
          );
          formItemIds.forEach((id) => newSet.delete(id));
        } else {
          // Marca todos
          console.log(
            `[ItemsSelection] Marcando todos os itens do formulário: ${formId}`
          );
          formItemIds.forEach((id) => newSet.add(id));
        }

        return newSet;
      });
    },
    [allMappedItems]
  );

  // Seleciona/Desseleciona todos os itens de uma seção específica (incluindo a própria seção)
  const handleSelectAllFromSection = useCallback(
    (sectionId: string, formId: string) => {
      // Encontra a seção
      const sectionItem = allMappedItems.find(
        (item) => item.id === sectionId && item.type === "section"
      );

      if (!sectionItem) {
        console.warn(`[ItemsSelection] Seção não encontrada: ${sectionId}`);
        return;
      }

      // Filtra todos os itens do formulário
      const formItems = allMappedItems.filter((item) => item.formId === formId);

      // Encontra o índice da seção
      const sectionIndex = formItems.findIndex((item) => item.id === sectionId);

      if (sectionIndex === -1) {
        console.warn(
          `[ItemsSelection] Índice da seção não encontrado: ${sectionId}`
        );
        return;
      }

      // Encontra o próximo índice de seção (ou o fim da lista)
      const nextSectionIndex = formItems.findIndex(
        (item, idx) => idx > sectionIndex && item.type === "section"
      );

      // Pega todos os itens da seção atual (incluindo a própria seção)
      const sectionItems =
        nextSectionIndex === -1
          ? formItems.slice(sectionIndex) // Vai até o fim
          : formItems.slice(sectionIndex, nextSectionIndex); // Vai até a próxima seção

      const sectionItemIds = sectionItems.map((item) => item.id);

      setSelectedItemIds((prev) => {
        const newSet = new Set(prev);

        // Verifica se todos os itens da seção já estão selecionados
        const allSelected = sectionItemIds.every((id) => newSet.has(id));

        if (allSelected) {
          // Desmarca todos os itens da seção
          console.log(
            `[ItemsSelection] Desmarcando todos os itens da seção: ${sectionId} (${sectionItemIds.length} itens)`
          );
          sectionItemIds.forEach((id) => newSet.delete(id));
        } else {
          // Marca todos os itens da seção
          console.log(
            `[ItemsSelection] Marcando todos os itens da seção: ${sectionId} (${sectionItemIds.length} itens)`
          );
          sectionItemIds.forEach((id) => newSet.add(id));
        }

        return newSet;
      });
    },
    [allMappedItems]
  );

  // Limpa todas as seleções
  const clearAllSelections = useCallback(() => {
    console.log("[ItemsSelection] Limpando todas as seleções");
    setSelectedItemIds(new Set());
  }, []);

  // Verifica se um item está selecionado
  const isSelected = useCallback(
    (itemId: string): boolean => {
      return selectedItemIds.has(itemId);
    },
    [selectedItemIds]
  );

  // Verifica se todos os itens de um formulário estão selecionados
  const isFormFullySelected = useCallback(
    (formId: string): boolean => {
      const formItems = allMappedItems.filter((item) => item.formId === formId);

      if (formItems.length === 0) return false;

      return formItems.every((item) => selectedItemIds.has(item.id));
    },
    [allMappedItems, selectedItemIds]
  );

  // Verifica se alguns itens do formulário estão selecionados
  const isFormPartiallySelected = useCallback(
    (formId: string): boolean => {
      const formItems = allMappedItems.filter((item) => item.formId === formId);

      if (formItems.length === 0) return false;

      const selectedCount = formItems.filter((item) =>
        selectedItemIds.has(item.id)
      ).length;

      return selectedCount > 0 && selectedCount < formItems.length;
    },
    [allMappedItems, selectedItemIds]
  );

  // Obtém lista de itens selecionados com seus dados completos
  const getSelectedItems = useCallback((): MappedFormImportableItem[] => {
    return allMappedItems.filter((item) => selectedItemIds.has(item.id));
  }, [allMappedItems, selectedItemIds]);

  // Conta quantos itens estão selecionados
  const selectedCount = useMemo(() => {
    return selectedItemIds.size;
  }, [selectedItemIds]);

  // Conta quantas questões estão selecionadas
  const selectedQuestionsCount = useMemo(() => {
    return getSelectedItems().filter(
      (item) => isMappedContent(item) && item.contentType === "question"
    ).length;
  }, [getSelectedItems]);

  // Conta itens por tipo de conteúdo
  const selectedContentCounts = useMemo(() => {
    const selected = getSelectedItems();
    return {
      questions: selected.filter(
        (item) => isMappedContent(item) && item.contentType === "question"
      ).length,
      titleDescriptions: selected.filter(
        (item) =>
          isMappedContent(item) && item.contentType === "title-description"
      ).length,
      images: selected.filter(
        (item) => isMappedContent(item) && item.contentType === "image"
      ).length,
      sections: selected.filter((item) => item.type === "section").length,
    };
  }, [getSelectedItems]);

  return {
    selectedItemIds,
    toggleItem,
    handleSelectAllFromForm,
    handleSelectAllFromSection,
    clearAllSelections,
    isSelected,
    isFormFullySelected,
    isFormPartiallySelected,
    getSelectedItems,
    selectedCount,
    selectedQuestionsCount,
    selectedContentCounts,
  };
};
