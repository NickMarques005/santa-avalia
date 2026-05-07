import React, { useMemo, useCallback } from "react";
import {
  BuilderFormSelectionProviderProps,
  BuilderFormSelectionContextValue,
  BuilderFormSelectionState,
} from "./types";
import { BuilderFormSelectionContext } from "./BuilderFormSelectionContext";
import { useFormSelectionPanelBehavior } from "../../hooks/form-selection/useFormSelectionPanelBehavior";
import { useFormSelectionBehavior } from "../../hooks/form-selection/useFormSelectionBehavior";
import { useFormsDataFetchingToImport } from "../../hooks/form-selection/useFormsDataFetchingToImport";
import { useGoogleFormsIntegration } from "../../hooks/form-selection/useGoogleFormsIntegration";
import { useFormInsertion } from "../../hooks/import-questions/useFormInsertion";

const BuilderFormSelectionProvider: React.FC<BuilderFormSelectionProviderProps> = ({
  children,
}) => {
  // Comportamento do painel
  const panelBehavior = useFormSelectionPanelBehavior();

  // Seleção de formulários
  const selectionBehavior = useFormSelectionBehavior();

  // Busca de dados (forms recentes e eventos)
  const formsData = useFormsDataFetchingToImport(panelBehavior.isOpen);

  // Integração com Google Forms
  const googleIntegration = useGoogleFormsIntegration();

  // Inserção de formulários completos para importação
  const formInsertion = useFormInsertion(selectionBehavior.selectedFormIds);

  // Limpa seleção ao fechar o painel
  const handleClosePanel = useCallback(() => {
    panelBehavior.closeFormSelectionPanel();
    selectionBehavior.clearAll();
  }, [panelBehavior, selectionBehavior]);

  // Carrega dados da aba quando necessário
  const handleSetActiveTab = useCallback(
    (tab: typeof panelBehavior.activeTab) => {
      panelBehavior.setActiveTab(tab);

      // Carrega dados da tab se necessário
      if (tab === "events" && formsData.eventFolders.length === 0) {
        formsData.fetchEventFolders();
      } else if (
        tab === "google" &&
        !googleIntegration.googleAuth.isAuthenticated
      ) {
        console.log(
          "[FormSelection] Tab Google selecionada - aguardando autenticação"
        );
      }
    },
    [panelBehavior, formsData, googleIntegration.googleAuth.isAuthenticated]
  );

  // Executa inserção dos formulários selecionados e fecha painel
  const handleConfirmSelection = useCallback(async () => {
    await formInsertion.insertSelectedForms();

    // Fecha painel após inserção bem-sucedida
    if (!formInsertion.isInserting) {
      handleClosePanel();
    }
  }, [formInsertion, handleClosePanel]);

  const state: BuilderFormSelectionState = useMemo(
    () => ({
      panel: {
        isOpen: panelBehavior.isOpen,
        activeTab: panelBehavior.activeTab,
        searchQuery: panelBehavior.searchQuery,
      },
      recentForms: formsData.recentForms,
      eventFolders: formsData.eventFolders,
      isLoadingForms: formsData.isLoadingForms,
      isInsertingForms: formInsertion.isInserting,
      selection: {
        selectedFormIds: selectionBehavior.selectedFormIds,
        toggleForm: selectionBehavior.toggleForm,
        selectAll: selectionBehavior.selectAll,
        clearAll: selectionBehavior.clearAll,
        isSelected: selectionBehavior.isSelected,
      },
      googleAuth: googleIntegration.googleAuth,
      isAuthenticating: googleIntegration.isAuthenticating,
      loadingGoogleForms: googleIntegration.loadingGoogleForms,
    }),
    [
      panelBehavior.isOpen,
      panelBehavior.activeTab,
      panelBehavior.searchQuery,
      formsData.recentForms,
      formsData.eventFolders,
      formsData.isLoadingForms,
      selectionBehavior,
      googleIntegration.googleAuth,
      googleIntegration.isAuthenticating,
      googleIntegration.loadingGoogleForms,
      formInsertion.isInserting,
    ]
  );

  const actions = useMemo(
    () => ({
      // Painel
      openPanel: panelBehavior.openFormSelectionPanel,
      closePanel: handleClosePanel,
      setActiveTab: handleSetActiveTab,
      setSearchQuery: panelBehavior.setSearchQuery,

      // Dados
      fetchRecentForms: formsData.fetchRecentForms,
      fetchEventFolders: formsData.fetchEventFolders,

      // Google OAuth
      authenticateWithGoogle: googleIntegration.authenticateWithGoogle,
      fetchMoreGoogleForms: googleIntegration.fetchMoreGoogleForms,
      disconnectGoogle: googleIntegration.disconnectGoogle,


      // Confirmação de seleção (insere forms e abre sidebar)
      confirmSelection: handleConfirmSelection,
    }),
    [
      panelBehavior.openFormSelectionPanel,
      panelBehavior.setSearchQuery,
      handleClosePanel,
      handleSetActiveTab,
      formsData.fetchRecentForms,
      formsData.fetchEventFolders,
      googleIntegration.authenticateWithGoogle,
      googleIntegration.fetchMoreGoogleForms,
      googleIntegration.disconnectGoogle,
      handleConfirmSelection,
    ]
  );

  const value: BuilderFormSelectionContextValue = useMemo(
    () => ({
      state,
      actions,
    }),
    [state, actions]
  );

  return (
    <BuilderFormSelectionContext.Provider value={value}>
      {children}
    </BuilderFormSelectionContext.Provider>
  );
};

export default BuilderFormSelectionProvider;