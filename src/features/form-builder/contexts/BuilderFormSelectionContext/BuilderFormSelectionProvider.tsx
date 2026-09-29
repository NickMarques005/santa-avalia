import React, { useMemo, useCallback } from "react";
import {
  BuilderFormSelectionProviderProps,
  BuilderFormSelectionContextValue,
  BuilderFormSelectionState,
} from "./types";
import { BuilderFormSelectionContext } from "./BuilderFormSelectionContext";
import { useFormSelectionPanelBehavior } from "../../hooks/form-selection/useFormSelectionPanelBehavior";
import { useFormSelectionBehavior } from "../../hooks/form-selection/useFormSelectionBehavior";
import { useImportableRecentForms } from "../../hooks/form-selection/useImportableRecentForms.api";
import { useImportableEventFolders } from "../../hooks/form-selection/useImportableEventFolders.api";
import { useGoogleFormsIntegration } from "../../hooks/form-selection/useGoogleFormsIntegration";
import { useFormInsertion } from "../../hooks/import-questions/useFormInsertion";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { PickedGoogleForm } from "@/features/google-forms/types/google-picker.types";
import { useFormBuilderStore } from "@/app/stores/form-builder";

const BuilderFormSelectionProvider: React.FC<BuilderFormSelectionProviderProps> = ({
  children,
}) => {
  // Form atualmente aberto no builder — nunca deve aparecer nas opções de importação
  const currentFormId = useFormBuilderStore((s) => s.formData?.id ?? null);

  // Comportamento do painel
  const panelBehavior = useFormSelectionPanelBehavior();

  // Seleção de formulários
  const selectionBehavior = useFormSelectionBehavior();

  // Busca server-side com debounce — evita 1 request por tecla digitada
  const debouncedSearchQuery = useDebouncedValue(panelBehavior.searchQuery, 300);

  // Aba "Recentes" — sempre habilitada enquanto o painel estiver aberto,
  // independente da aba ativa (mantém o comportamento anterior de já
  // carregar recentes de cara ao abrir o painel).
  const recentFormsQuery = useImportableRecentForms({
    search: debouncedSearchQuery,
    enabled: panelBehavior.isOpen,
    excludeFormId: currentFormId,
  });

  // Aba "Eventos" — só busca quando o painel está aberto E a aba está
  // ativa (React Query cuida do "lazy fetch só no primeiro clique" via
  // `enabled`, com cache/staleTime evitando refetch a cada troca de aba).
  const eventFoldersQuery = useImportableEventFolders({
    search: debouncedSearchQuery,
    enabled: panelBehavior.isOpen && panelBehavior.activeTab === "events",
    excludeFormId: currentFormId,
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

  // Integração com Google Forms (auth + Picker)
  const googleIntegration = useGoogleFormsIntegration();

  // Inserção de formulários completos para importação
  const formInsertion = useFormInsertion(
    selectionBehavior.selectedFormIds,
    googleIntegration.googleAuth.accessToken
  );

  // Limpa seleção ao fechar o painel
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

  // Sincroniza forms escolhidos no Picker com a seleção compartilhada
  // (origem "google"), sem duplicar quem já estiver selecionado.
  const syncPickedIntoSelection = useCallback(
    (picked: PickedGoogleForm[]) => {
      picked.forEach((form) => {
        if (!selectionBehavior.isSelected(form.id)) {
          selectionBehavior.toggleForm(form.id, "google");
        }
      });
    },
    [selectionBehavior]
  );

  const handleOpenGooglePicker = useCallback(async () => {
    const picked = await googleIntegration.connectAndPick();
    syncPickedIntoSelection(picked);
  }, [googleIntegration, syncPickedIntoSelection]);

  const handlePasteGoogleFormLink = useCallback(
    async (urlOrId: string) => {
      const picked = await googleIntegration.pasteLink(urlOrId);
      syncPickedIntoSelection(picked);
    },
    [googleIntegration, syncPickedIntoSelection]
  );

  const handleRemovePickedGoogleForm = useCallback(
    (id: string) => {
      googleIntegration.removePicked(id);
      if (selectionBehavior.isSelected(id)) {
        selectionBehavior.toggleForm(id, "google");
      }
    },
    [googleIntegration, selectionBehavior]
  );

  // Desconectar também derruba qualquer id de origem "google" da seleção —
  // senão o contador "Importar (N)" fica com ids órfãos que o usuário não
  // consegue mais ver/remover no painel.
  const handleDisconnectGoogle = useCallback(() => {
    selectionBehavior.selectedFormIds.forEach((origin, id) => {
      if (origin === "google") selectionBehavior.toggleForm(id, "google");
    });
    googleIntegration.disconnectGoogle();
  }, [selectionBehavior, googleIntegration]);

  // Executa inserção dos formulários selecionados e fecha painel
  const handleConfirmSelection = useCallback(async () => {
    await formInsertion.insertSelectedForms();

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
      currentFormId,
      recentForms,
      eventFolders,
      isLoadingForms,
      isInsertingForms: formInsertion.isInserting,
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
      googleAuth: googleIntegration.googleAuth,
      isAuthenticating: googleIntegration.isAuthenticating,
      isGooglePickerBusy: googleIntegration.isGooglePickerBusy,
      pickedGoogleForms: googleIntegration.pickedForms,
    }),
    [
      panelBehavior.isOpen,
      panelBehavior.activeTab,
      panelBehavior.searchQuery,
      currentFormId,
      recentForms,
      eventFolders,
      isLoadingForms,
      recentFormsQuery.hasNextPage,
      recentFormsQuery.isFetchingNextPage,
      eventFoldersQuery.hasNextPage,
      eventFoldersQuery.isFetchingNextPage,
      selectionBehavior,
      googleIntegration.googleAuth,
      googleIntegration.isAuthenticating,
      googleIntegration.isGooglePickerBusy,
      googleIntegration.pickedForms,
      formInsertion.isInserting,
    ]
  );

  const actions = useMemo(
    () => ({
      // Painel
      openPanel: panelBehavior.openFormSelectionPanel,
      closePanel: handleClosePanel,
      setActiveTab: panelBehavior.setActiveTab,
      setSearchQuery: panelBehavior.setSearchQuery,

      // Dados — paginação server-side
      fetchNextRecentFormsPage,
      fetchNextEventFoldersPage,

      // Google OAuth + Picker
      openGooglePicker: handleOpenGooglePicker,
      pasteGoogleFormLink: handlePasteGoogleFormLink,
      removePickedGoogleForm: handleRemovePickedGoogleForm,
      disconnectGoogle: handleDisconnectGoogle,

      // Confirmação de seleção (insere forms e abre sidebar)
      confirmSelection: handleConfirmSelection,
    }),
    [
      panelBehavior.openFormSelectionPanel,
      panelBehavior.setActiveTab,
      panelBehavior.setSearchQuery,
      handleClosePanel,
      fetchNextRecentFormsPage,
      fetchNextEventFoldersPage,
      handleOpenGooglePicker,
      handlePasteGoogleFormLink,
      handleRemovePickedGoogleForm,
      handleDisconnectGoogle,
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
