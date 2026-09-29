import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderFormMapping } from "../BuilderFormMappingContext";
import { BuilderItemNavigationContext } from "./BuilderItemNavigationContext";
import {
  BuilderItemNavigationContextValue,
  BuilderItemNavigationProviderProps
} from "./types";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";
import { isNonSelectableBuilderItemType, MappedBuilderItem } from "../../types/builder-drag.types";
import { scrollBuilderItemIntoView } from "../../helpers/builder/builderDataAttributes.helper";

// Provider do contexto de navegação entre itens do construtor de formulários
const BuilderItemNavigationProvider: React.FC<BuilderItemNavigationProviderProps> = ({ children }) => {
  const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);
  const selectItem = useFormBuilderStore((s) => s.selectItem);
  const sections = useFormBuilderStore((s) => s.sections.sections);

  const {
    getNextItem,
    getPreviousItem,
    getFirstItem,
    getLastItem,
  } = useBuilderFormMapping();

  // Helper para verificar se um item é selecionável
  const isSelectableItem = useCallback((item: MappedBuilderItem | null): boolean => {
    if (!item) return false;
    return !isNonSelectableBuilderItemType(item.type);
  }, []);

  // Helper para converter MappedBuilderItem -> SelectedBuilderItem
  const mapToSelectedItem = useCallback((mappedItem: MappedBuilderItem): SelectedBuilderItem | null => {
    if (mappedItem.type === "section") {
      return {
        id: mappedItem.sectionId,
        type: "section",
        sectionId: null,
      };
    }

    // Para items de conteúdo, buscar o tipo real na store
    const section = sections.find((s) => s.id === mappedItem.sectionId);
    if (!section) return null;

    const content = section.content.find((c) => c.id === mappedItem.contentId);
    if (!content) return null;

    // Usa o tipo real do conteúdo (question, title-description, image)
    return {
      id: content.id,
      type: content.type,
      sectionId: section.id,
    };
  }, [sections]);

  // Converte selectedItem para ID composto
  const getCurrentCompositeId = useCallback((): string | null => {
    if (!selectedItem) return null;

    if (selectedItem.type === "section") {
      return `section:${selectedItem.id}`;
    }

    // Para todos os tipos de conteúdo
    return `content:${selectedItem.sectionId}:${selectedItem.id}`;
  }, [selectedItem]);

  // Helper para encontrar o próximo item selecionável
  const findNextSelectableItem = useCallback(
    (currentId: string): MappedBuilderItem | null => {
      let nextItem = getNextItem(currentId);
      const visited = new Set<string>();  // Mapeamento para detectar ciclos

      // Continua buscando enquanto encontrar itens não-selecionáveis

      while (nextItem && !isSelectableItem(nextItem)) {
        if (visited.has(nextItem.id)) { // Detecta ciclo
          console.warn("Ciclo detectado na navegação do builder");
          return null;  // Evita loop infinito
        }

        visited.add(nextItem.id); // Marca como visitado
        nextItem = getNextItem(nextItem.id); // Avança para o próximo item
      }

      return nextItem;
    },
    [getNextItem, isSelectableItem]
  );

  // Helper para encontrar o item anterior selecionável
  const findPreviousSelectableItem = useCallback((currentId: string): MappedBuilderItem | null => {
    let previousItem = getPreviousItem(currentId);

    // Continua buscando enquanto encontrar itens não-selecionáveis
    while (previousItem && !isSelectableItem(previousItem)) {
      previousItem = getPreviousItem(previousItem.id);
    }

    return previousItem;
  }, [getPreviousItem, isSelectableItem]);

  // Helper para encontrar o primeiro item selecionável
  const findFirstSelectableItem = useCallback((): MappedBuilderItem | null => {
    const firstItem = getFirstItem();

    if (!firstItem) return null;

    // Se o primeiro item já é selecionável, retorna ele
    if (isSelectableItem(firstItem)) return firstItem;

    // Caso contrário, busca o próximo selecionável
    return findNextSelectableItem(firstItem.id);
  }, [getFirstItem, isSelectableItem, findNextSelectableItem]);

  // Helper para encontrar o último item selecionável
  const findLastSelectableItem = useCallback((): MappedBuilderItem | null => {
    const lastItem = getLastItem();

    if (!lastItem) return null;

    // Se o último item já é selecionável, retorna ele
    if (isSelectableItem(lastItem)) return lastItem;

    // Caso contrário, busca o anterior selecionável
    return findPreviousSelectableItem(lastItem.id);
  }, [getLastItem, isSelectableItem, findPreviousSelectableItem]);

  const goToNextItem = useCallback(() => {
    const currentId = getCurrentCompositeId();

    if (!currentId) {
      // Se nada está selecionado, seleciona o primeiro item selecionável
      const first = findFirstSelectableItem();
      if (first) {
        const selectedItem = mapToSelectedItem(first);
        if (selectedItem) selectItem(selectedItem);
      }
      return;
    }

    const next = findNextSelectableItem(currentId);
    if (next) {
      const selectedItem = mapToSelectedItem(next);
      if (selectedItem) selectItem(selectedItem);
    }
  }, [getCurrentCompositeId, findNextSelectableItem, selectItem, findFirstSelectableItem, mapToSelectedItem]);

  const goToPreviousItem = useCallback(() => {
    const currentId = getCurrentCompositeId();
    if (!currentId) return;

    const previous = findPreviousSelectableItem(currentId);
    if (previous) {
      const selectedItem = mapToSelectedItem(previous);
      if (selectedItem) selectItem(selectedItem);
    }
  }, [getCurrentCompositeId, findPreviousSelectableItem, selectItem, mapToSelectedItem]);

  const goToFirstItem = useCallback(() => {
    const first = findFirstSelectableItem();
    if (first) {
      const selectedItem = mapToSelectedItem(first);
      if (selectedItem) {
        selectItem(selectedItem);
        requestAnimationFrame(() =>
          scrollBuilderItemIntoView(selectedItem.id, selectedItem.type, {
            block: "start",
          })
        );
      }
    }
  }, [findFirstSelectableItem, selectItem, mapToSelectedItem]);

  const goToLastItem = useCallback(() => {
    const last = findLastSelectableItem();
    if (last) {
      const selectedItem = mapToSelectedItem(last);
      if (selectedItem) {
        selectItem(selectedItem);
        requestAnimationFrame(() =>
          scrollBuilderItemIntoView(selectedItem.id, selectedItem.type, {
            block: "end",
          })
        );
      }
    }
  }, [findLastSelectableItem, selectItem, mapToSelectedItem]);

  const value: BuilderItemNavigationContextValue = useMemo(
    () => ({
      goToNextItem,
      goToPreviousItem,
      goToFirstItem,
      goToLastItem,
    }),
    [goToNextItem, goToPreviousItem, goToFirstItem, goToLastItem]
  );

  return (
    <BuilderItemNavigationContext.Provider value={value}>
      {children}
    </BuilderItemNavigationContext.Provider>
  );
};

export default BuilderItemNavigationProvider;