import React, { useMemo, useCallback, useEffect, useState } from "react";
import {
  BuilderImportQuestionsProviderProps,
  BuilderImportQuestionsContextValue,
  BuilderImportQuestionsState,
} from "./types";
import { BuilderImportQuestionsContext } from "./BuilderImportQuestionsContext";
import { FormWithSections } from "../../types/form-builder-import.types";
import { useImportQuestionsSidebarBehavior } from "../../hooks/import-questions/useImportQuestionsSidebarBehavior";
import { useFormFlatMapping } from "../../hooks/import-questions/useFormFlatMapping";
import { useFormItemsSelection } from "../../hooks/import-questions/useFormItemsSelection";
import { useFormQuestionsImportExecution } from "../../hooks/import-questions/useFormQuestionsImportExecution";

/**
 * Provider para gerenciar a importação de questões no sidebar
 * Responsabilidades:
 * - Receber formulários completos do painel de seleção
 * - Converter formulários em flat lists para renderização
 * - Gerenciar seleção de itens (questões, seções, etc)
 * - Executar importação de itens selecionados para o formulário atual
 */
const BuilderImportQuestionsProvider: React.FC<
  BuilderImportQuestionsProviderProps
> = ({ children }) => {
  // Estado dos formulários carregados para importação
  const [formsToImport, setFormsToImport] = useState<FormWithSections[]>([]);

  // Comportamento do sidebar (abrir/fechar)
  const sidebarBehavior = useImportQuestionsSidebarBehavior();

  // Mapeamento de formulários para flat lists
  const flatMapping = useFormFlatMapping(formsToImport);

  // Seleção de itens dos formulários
  const itemsSelection = useFormItemsSelection(flatMapping.allMappedItems);

  // Execução da importação
  const importExecution = useFormQuestionsImportExecution({
    importAfterSelectedItem: true // Habilita a importação de itens (questões) embaixo de itens selecionados
  });

  // Escuta evento de abertura do sidebar (disparado pelo painel de seleção)
  useEffect(() => {
    const handleOpenSidebar = (event: CustomEvent<{ forms: FormWithSections[] }>) => {
      console.log(
        "[ImportQuestions] Recebendo formulários para importação:",
        event.detail.forms.length
      );

      setFormsToImport(event.detail.forms);
      sidebarBehavior.openSidebar();
    };

    window.addEventListener(
      "open-import-questions-sidebar",
      handleOpenSidebar as EventListener
    );

    return () => {
      window.removeEventListener(
        "open-import-questions-sidebar",
        handleOpenSidebar as EventListener
      );
    };
  }, [sidebarBehavior]);

  // Fecha sidebar e limpa estado
  const handleCloseSidebar = useCallback(() => {
    sidebarBehavior.closeSidebar();
    itemsSelection.clearAllSelections();
    setFormsToImport([]);
  }, [sidebarBehavior, itemsSelection]);

  // Executa importação dos itens selecionados
  const handleExecuteImport = useCallback(async () => {
    const selectedItems = itemsSelection.getSelectedItems();

    if (selectedItems.length === 0) {
      console.warn("[ImportQuestions] Nenhum item selecionado para importar");
      return;
    }

    await importExecution.executeImport(selectedItems, formsToImport);

    // Fecha sidebar após importação bem-sucedida
    if (!importExecution.isImporting) {
      handleCloseSidebar();
    }
  }, [itemsSelection, importExecution, formsToImport, handleCloseSidebar]);

  const state: BuilderImportQuestionsState = useMemo(
    () => ({
      sidebar: {
        isOpen: sidebarBehavior.isOpen,
      },
      formsToImport,
      flatMappedForms: flatMapping.mappedForms,
      allMappedItems: flatMapping.allMappedItems,
      isImporting: importExecution.isImporting,
      selection: {
        selectedItemIds: itemsSelection.selectedItemIds,
        toggleItem: itemsSelection.toggleItem,
        handleSelectAllFromForm: itemsSelection.handleSelectAllFromForm,
        handleSelectAllFromSection: itemsSelection.handleSelectAllFromSection,
        clearAllSelections: itemsSelection.clearAllSelections,
        isSelected: itemsSelection.isSelected,
        getSelectedItems: itemsSelection.getSelectedItems,
      },
    }),
    [
      sidebarBehavior.isOpen,
      formsToImport,
      flatMapping,
      itemsSelection,
      importExecution.isImporting,
    ]
  );

  const actions = useMemo(
    () => ({
      // Sidebar
      openSidebar: sidebarBehavior.openSidebar,
      closeSidebar: handleCloseSidebar,

      // Importação
      executeImport: handleExecuteImport,
    }),
    [sidebarBehavior.openSidebar, handleCloseSidebar, handleExecuteImport]
  );

  const value: BuilderImportQuestionsContextValue = useMemo(
    () => ({
      state,
      actions,
    }),
    [state, actions]
  );

  return (
    <BuilderImportQuestionsContext.Provider value={value}>
      {children}
    </BuilderImportQuestionsContext.Provider>
  );
};

export default BuilderImportQuestionsProvider;