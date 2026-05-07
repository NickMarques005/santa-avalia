import React, { useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { FormBuilderMappingContext } from "./BuilderFormMappingContext";
import {
  FormBuilderMappingContextValue,
  BuilderFormMappingProviderProps,
} from "./types";
import { MappedBuilderItem } from "../../types/builder-drag.types";

const BuilderFormMappingProvider: React.FC<BuilderFormMappingProviderProps> = ({ children }) => {
  const sections = useFormBuilderStore((s) => s.sections.sections);

  /**
   * Gera mapeamento completo dos itens do builder
   * 
   * Estrutura de cada seção:
   * 1. section (header)
   * 2. section-empty OU content items
   * 3. section-footer (sempre no final)
   */
  const allMappedBuilderItems = useMemo<MappedBuilderItem[]>(() => {
    const items: MappedBuilderItem[] = [];
    let globalIndex = 0;

    sections.forEach((section) => {
      // 1. Header da seção
      items.push({
        id: `section:${section.id}`,
        type: "section",
        sectionId: section.id,
        index: globalIndex++,
      });

      const isEmpty = section.content.length === 0;

      if (isEmpty) {
        // 2a. Seção vazia: marker especial
        items.push({
          id: `section-empty:${section.id}`,
          type: "section-empty",
          sectionId: section.id,
          index: globalIndex++,
        });
      } else {
        // 2b. Seção com conteúdo: renderiza contents
        section.content.forEach((content) => {
          items.push({
            id: `content:${section.id}:${content.id}`,
            type: "content",
            sectionId: section.id,
            contentId: content.id,
            index: globalIndex++,
          });
        });
      }

      // 3. Footer da seção (SEMPRE no final)
      items.push({
        id: `section-footer:${section.id}`,
        type: "section-footer",
        sectionId: section.id,
        index: globalIndex++,
      });
    });

    return items;
  }, [sections]);

  // IDs compostos para uso no DnD
  const allBuilderItemIds = useMemo(
    () => allMappedBuilderItems.map((item) => item.id),
    [allMappedBuilderItems]
  );

  // Helper: encontrar item por ID composto
  const findItemByCompositeId = (compositeId: string): MappedBuilderItem | null => {
    return allMappedBuilderItems.find((item) => item.id === compositeId) ?? null;
  };

  // Helper: encontrar índice do item
  const findItemIndex = (compositeId: string): number => {
    return allMappedBuilderItems.findIndex((item) => item.id === compositeId);
  };

  // Navegação: próximo item
  const getNextItem = (currentId: string): MappedBuilderItem | null => {
    const currentIndex = findItemIndex(currentId);
    if (currentIndex === -1 || currentIndex >= allMappedBuilderItems.length - 1) return null;
    return allMappedBuilderItems[currentIndex + 1];
  };

  // Navegação: item anterior
  const getPreviousItem = (currentId: string): MappedBuilderItem | null => {
    const currentIndex = findItemIndex(currentId);
    if (currentIndex <= 0) return null;
    return allMappedBuilderItems[currentIndex - 1];
  };

  // Navegação: primeiro item
  const getFirstItem = (): MappedBuilderItem | null => {
    return allMappedBuilderItems[0] ?? null;
  };

  // Navegação: último item
  const getLastItem = (): MappedBuilderItem | null => {
    return allMappedBuilderItems[allMappedBuilderItems.length - 1] ?? null;
  };

  const value: FormBuilderMappingContextValue = useMemo(
    () => ({
      allMappedBuilderItems,
      allBuilderItemIds,
      getNextItem,
      getPreviousItem,
      getFirstItem,
      getLastItem,
      findItemByCompositeId,
      findItemIndex,
    }),
    [allMappedBuilderItems, allBuilderItemIds]
  );

  return (
    <FormBuilderMappingContext.Provider value={value}>{children}</FormBuilderMappingContext.Provider>
  );
};

export default BuilderFormMappingProvider;