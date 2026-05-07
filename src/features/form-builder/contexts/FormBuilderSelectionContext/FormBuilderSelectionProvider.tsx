import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type {
  SelectedBuilderItem,
  BuilderItemType,
} from "@/shared/types/features/builder/form-builder-selection.types";
import {
  FormBuilderSelectionContextValue,
  FormBuilderSelectionProviderProps,
} from "./types";
import { FormBuilderSelectionContext } from "./FormBuilderSelectionContext";
import { useScrollToSelectedBuilderItem } from "../../hooks/ui/useScrollToSelectedBuilderItem";

const FormBuilderSelectionProvider: React.FC<
  FormBuilderSelectionProviderProps
> = ({ children }) => {
  // Store selectors
  const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);
  const selectItemStore = useFormBuilderStore((s) => s.selectItem);
  const selectSectionStore = useFormBuilderStore((s) => s.selectSection);
  const selectQuestionStore = useFormBuilderStore((s) => s.selectQuestion);
  const selectTitleDescriptionStore = useFormBuilderStore(
    (s) => s.selectTitleDescription
  );
  const selectImageStore = useFormBuilderStore((s) => s.selectImage);
  const clearSelectionStore = useFormBuilderStore((s) => s.clearSelection);

  // Scroll automático para item selecionado
  useScrollToSelectedBuilderItem(selectedItem, {
    behavior: "smooth",
    block: "center",
    offset: undefined, // padrão
    minVisiblePercentage: 60,
    delay: 150,
    onlyIfNotVisible: true,
    visibilityMargin: 20,
    autoScrollEnabled: true,
  });

  // Seleciona uma seção
  const selectSection = useCallback(
    (sectionId: string) => {
      selectSectionStore(sectionId);
    },
    [selectSectionStore]
  );

  // Seleciona uma questão
  const selectQuestion = useCallback(
    (sectionId: string, questionId: string) => {
      selectQuestionStore(sectionId, questionId);
    },
    [selectQuestionStore]
  );

  // Seleciona um title-description
  const selectTitleDescription = useCallback(
    (sectionId: string, itemId: string) => {
      selectTitleDescriptionStore(sectionId, itemId);
    },
    [selectTitleDescriptionStore]
  );

  // Seleciona uma image
  const selectImage = useCallback(
    (sectionId: string, itemId: string) => {
      selectImageStore(sectionId, itemId);
    },
    [selectImageStore]
  );

  // Seleciona um item genérico
  const selectItem = useCallback(
    (item: SelectedBuilderItem) => {
      selectItemStore(item);
    },
    [selectItemStore]
  );

  // Limpa a seleção
  const clearSelection = useCallback(() => {
    clearSelectionStore();
  }, [clearSelectionStore]);

  // Verifica se um item está selecionado
  const isItemSelected = useCallback(
    (id: string, type: BuilderItemType) => {
      return selectedItem?.id === id && selectedItem?.type === type;
    },
    [selectedItem]
  );

  // Verifica se algum conteúdo está selecionado
  const isContentSelected = useCallback(
    (id: string) => {
      return selectedItem?.id === id && selectedItem?.type !== "section";
    },
    [selectedItem]
  );

  // Verifica se uma seção está selecionada
  const isSectionSelected = useCallback(
    (sectionId: string) => {
      return selectedItem?.id === sectionId && selectedItem?.type === "section";
    },
    [selectedItem]
  );

  const contextValue: FormBuilderSelectionContextValue = useMemo(
    () => ({
      selectedItem,
      selectSection,
      selectQuestion,
      selectTitleDescription,
      selectImage,
      selectItem,
      clearSelection,
      isItemSelected,
      isContentSelected,
      isSectionSelected,
    }),
    [
      selectedItem,
      selectSection,
      selectQuestion,
      selectTitleDescription,
      selectImage,
      selectItem,
      clearSelection,
      isItemSelected,
      isContentSelected,
      isSectionSelected,
    ]
  );

  return (
    <FormBuilderSelectionContext.Provider value={contextValue}>
      {children}
    </FormBuilderSelectionContext.Provider>
  );
};

export default FormBuilderSelectionProvider;