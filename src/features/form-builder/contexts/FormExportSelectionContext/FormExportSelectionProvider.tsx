import React, { useMemo, useCallback } from "react";
import {
  FormExportSelectionProviderProps,
  FormExportSelectionContextValue,
  FormExportSelectionState,
} from "./types";
import { FormExportSelectionContext } from "./FormExportSelectionContext";
import { useFormSelectionPanelBehavior } from "../../hooks/form-selection/useFormSelectionPanelBehavior";
import { useFormSelectionBehavior } from "../../hooks/form-selection/useFormSelectionBehavior";
import { useImportableRecentForms } from "../../hooks/form-selection/useImportableRecentForms.api";
import { useImportableEventFolders } from "../../hooks/form-selection/useImportableEventFolders.api";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";

// Contexto de seleção pra exportação em lote (Parte C) — mesma forma de
// `BuilderFormSelectionProvider` (import), mas sem Google Picker/OAuth de
// descoberta: aqui a lista é sempre "meus formulários" (recentes/eventos), o
// destino (CSV/XLSX/Google Forms) é escolhido depois no rodapé do painel
// (`ExportDestinationStep`, fora deste contexto).
const FormExportSelectionProvider: React.FC<FormExportSelectionProviderProps> = ({
  children,
}) => {
  const panelBehavior = useFormSelectionPanelBehavior();
  const selectionBehavior = useFormSelectionBehavior();

  const debouncedSearchQuery = useDebouncedValue(panelBehavior.searchQuery, 300);

  const recentFormsQuery = useImportableRecentForms({
    search: debouncedSearchQuery,
    enabled: panelBehavior.isOpen,
  });

  const eventFoldersQuery = useImportableEventFolders({
    search: debouncedSearchQuery,
    enabled: panelBehavior.isOpen && panelBehavior.activeTab === "events",
  });

  const recentForms = useMemo(
    () => recentFormsQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [recentFormsQuery.data],
  );

  const eventFolders = useMemo(
    () => eventFoldersQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [eventFoldersQuery.data],
  );

  const isLoadingForms =
    panelBehavior.activeTab === "events"
      ? eventFoldersQuery.isLoading
      : recentFormsQuery.isLoading;

  const handleClosePanel = useCallback(() => {
    panelBehavior.closeFormSelectionPanel();
    selectionBehavior.clearAll();
  }, [panelBehavior, selectionBehavior]);

  const fetchNextRecentFormsPage = useCallback(() => {
    if (recentFormsQuery.hasNextPage && !recentFormsQuery.isFetchingNextPage) {
      recentFormsQuery.fetchNextPage();
    }
  }, [recentFormsQuery]);

  const fetchNextEventFoldersPage = useCallback(() => {
    if (eventFoldersQuery.hasNextPage && !eventFoldersQuery.isFetchingNextPage) {
      eventFoldersQuery.fetchNextPage();
    }
  }, [eventFoldersQuery]);

  const state: FormExportSelectionState = useMemo(
    () => ({
      panel: {
        isOpen: panelBehavior.isOpen,
        activeTab: panelBehavior.activeTab,
        searchQuery: panelBehavior.searchQuery,
      },
      recentForms,
      eventFolders,
      isLoadingForms,
      hasMoreRecentForms: !!recentFormsQuery.hasNextPage,
      isLoadingMoreRecentForms: recentFormsQuery.isFetchingNextPage,
      hasMoreEventFolders: !!eventFoldersQuery.hasNextPage,
      isLoadingMoreEventFolders: eventFoldersQuery.isFetchingNextPage,
      selection: {
        selectedFormIds: selectionBehavior.selectedFormIds,
        toggleForm: selectionBehavior.toggleForm,
        selectAll: selectionBehavior.selectAll,
        clearAll: selectionBehavior.clearAll,
        isSelected: selectionBehavior.isSelected,
      },
    }),
    [
      panelBehavior.isOpen,
      panelBehavior.activeTab,
      panelBehavior.searchQuery,
      recentForms,
      eventFolders,
      isLoadingForms,
      recentFormsQuery.hasNextPage,
      recentFormsQuery.isFetchingNextPage,
      eventFoldersQuery.hasNextPage,
      eventFoldersQuery.isFetchingNextPage,
      selectionBehavior,
    ],
  );

  const actions = useMemo(
    () => ({
      openPanel: panelBehavior.openFormSelectionPanel,
      closePanel: handleClosePanel,
      setActiveTab: panelBehavior.setActiveTab,
      setSearchQuery: panelBehavior.setSearchQuery,
      fetchNextRecentFormsPage,
      fetchNextEventFoldersPage,
    }),
    [
      panelBehavior.openFormSelectionPanel,
      panelBehavior.setActiveTab,
      panelBehavior.setSearchQuery,
      handleClosePanel,
      fetchNextRecentFormsPage,
      fetchNextEventFoldersPage,
    ],
  );

  const value: FormExportSelectionContextValue = useMemo(
    () => ({ state, actions }),
    [state, actions],
  );

  return (
    <FormExportSelectionContext.Provider value={value}>
      {children}
    </FormExportSelectionContext.Provider>
  );
};

export default FormExportSelectionProvider;
