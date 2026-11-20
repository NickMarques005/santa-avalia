import type { StateCreator } from "zustand";
import { createStore } from "../core/createStore";
import type { FormBuilderStore, LifecycleActions } from "./types";

// Slices
import {
  createFormDataSlice,
  resetFormDataSlice,
} from "./slices/form-data.slice";
import {
  createSectionsSlice,
  resetSectionsSlice,
} from "./slices/sections.slice";
import { createContentSlice, resetContentSlice } from "./slices/content.slice";
import { createUISlice, resetUISlice } from "./slices/ui.slice";
import {
  createRelatedDataSlice,
  resetRelatedDataSlice,
} from "./slices/related-data.slice";

// Actions
import { createApiActions } from "./actions/api.actions";
import { createPersistenceActions } from "./actions/persistence.actions";
import { cancelScheduledAutoSave } from "./helpers/autoSaveScheduler.helpers";
import { createValidationActions } from "./actions/validation.actions";
import { createEditSelectionSlice, resetEditSelectionSlice } from "./slices/editSelection.slice";
import { createClipboardSlice, resetClipboardSlice } from "./slices/clipboard.slice";
import { createEditActions } from "./actions/edit.actions";
import { createHistorySlice, resetHistorySlice } from "./slices/history.slice";
import { createThemeSlice, resetThemeSlice } from "./slices/theme.slice";
import { createSettingsSlice, resetSettingsSlice } from "./slices/settings.slice";
import { createDisplacementSlice } from "./slices/displacement.slice";
import { createScoringSlice, resetScoringSlice } from "./slices/scoring.slice";
import { createVersioningActions } from "./actions/versioning.actions";

// Factory para criação do Form Builder Store
const createFormBuilderStore: StateCreator<FormBuilderStore, [], []> = (
  set,
  get,
  store
) => {
  // Cria slices
  const formDataSlice = createFormDataSlice(set, get, store);
  const sectionsSlice = createSectionsSlice(set, get, store);
  const contentSlice = createContentSlice(set, get, store);
  const themeSlice = createThemeSlice(set, get, store);
  const uiSlice = createUISlice(set, get, store);
  const relatedDataSlice = createRelatedDataSlice(set, get, store);
  const editSelectionSlice = createEditSelectionSlice(set, get, store);
  const clipboardSlice = createClipboardSlice(set, get, store);
  const historySlice = createHistorySlice(set, get, store);
  const settingsSlice = createSettingsSlice(set, get, store);
  const displacementSlice = createDisplacementSlice(set, get, store);
  const scoringSlice = createScoringSlice(set, get, store);

  // Cria actions
  const apiActions = createApiActions(set, get, store);
  const persistenceActions = createPersistenceActions(set, get, store);
  const validationActions = createValidationActions(set, get, store);
  const editActions = createEditActions(set, get, store);
  const versioningActions = createVersioningActions(set, get, store);

  // Lifecycle actions
  const lifecycleActions: LifecycleActions = {
    initialize: async (formId: string | null) => {
      if (!formId) {
        // Novo formulário - reseta tudo
        lifecycleActions.reset();
        return;
      }

      // Voltando pro form que já está em memória (pill da sessão): mostra o
      // que tem e revalida por trás. Com alteração não enviada, não recarrega
      // (sobrescreveria o que o usuário fez) — tenta enviar de novo.
      const current = get();
      if (current.formData?.id === formId) {
        if (current.ui.hasUnsavedChanges || current.ui.isSaving) {
          current.saveChanges().catch(() => {});
          return;
        }
        await apiActions.loadForm(formId, { silent: true });
        return;
      }

      // Trocando de form sem sair do builder (aba Recentes, busca): envia antes o que ficou pendente do anterior —
      // o loadForm zera `hasUnsavedChanges`, e o autosave agendado não salvaria mais nada.
      if (current.formData?.id && current.ui.hasUnsavedChanges) {
        cancelScheduledAutoSave();
        await current.saveChanges().catch(() => {});
      }

      // Carrega formulário existente
      await apiActions.loadForm(formId);
      await apiActions.loadRelatedData();
    },

    reset: () => {
      // Reset de todos os slices
      resetFormDataSlice(set);
      resetSectionsSlice(set);
      resetContentSlice(set);
      resetThemeSlice(set);
      resetSettingsSlice(set);
      resetUISlice(set);
      resetRelatedDataSlice(set);
      resetEditSelectionSlice(set);
      resetClipboardSlice(set);
      resetHistorySlice(set);
      resetScoringSlice(set);
    },
  };

  // Combina tudo
  return {
    // Slices
    ...formDataSlice,
    ...sectionsSlice,
    ...contentSlice,
    ...displacementSlice,
    ...themeSlice,
    ...uiSlice,
    ...relatedDataSlice,
    ...editSelectionSlice,
    ...clipboardSlice,
    ...historySlice,
    ...settingsSlice,
    ...scoringSlice,

    // Actions
    ...apiActions,
    ...persistenceActions,
    ...validationActions,
    ...lifecycleActions,
    ...editActions,
    ...versioningActions,
  } as FormBuilderStore;
};

// Hook principal do store
export const useFormBuilderStore = createStore<FormBuilderStore>(
  createFormBuilderStore,
  {
    name: "form-builder-store",
    persist: false,
  }
);

// Dados do formulário
export const selectFormData = (state: FormBuilderStore) => state.formData;

// Seções
export const selectSections = (state: FormBuilderStore) =>
  state.sections.sections;

// UI state
export const selectUI = (state: FormBuilderStore) => state.ui;

// Loading states
export const selectIsLoading = (state: FormBuilderStore) => state.ui.isLoading;
export const selectIsSaving = (state: FormBuilderStore) => state.ui.isSaving;
export const selectIsLoadingRelated = (state: FormBuilderStore) =>
  state.ui.isLoadingRelated;

// Mudanças não salvas
export const selectHasUnsavedChanges = (state: FormBuilderStore) =>
  state.ui.hasUnsavedChanges;
export const selectIsDirty = (state: FormBuilderStore) => state.ui.isDirty;

// Erro
export const selectError = (state: FormBuilderStore) => state.ui.error;

// Item selecionado
export const selectSelectedItem = (state: FormBuilderStore) =>
  state.ui.selectedItem;

// Seção selecionada
export const selectSelectedSection = (state: FormBuilderStore) => {
  const item = state.ui.selectedItem;
  if (!item || item.type !== "section") return null;
  return state.sections.sections.find((s) => s.id === item.id) ?? null;
};

// Conteúdo selecionado (question, title-description, image)
export const selectSelectedContent = (state: FormBuilderStore) => {
  const item = state.ui.selectedItem;
  if (!item || item.type === "section" || !item.sectionId) return null;

  const section = state.sections.sections.find((s) => s.id === item.sectionId);
  if (!section) return null;

  return section.content.find((c) => c.id === item.id) ?? null;
};

// Dados relacionados
export const selectRelatedData = (state: FormBuilderStore) => state.relatedData;

// Edit Selection
export const selectEditSelection = (state: FormBuilderStore) => state.editSelection;
export const selectEditSelectedItems = (state: FormBuilderStore) =>
  state.editSelection.selectedItems;
export const selectEditSelectionMode = (state: FormBuilderStore) =>
  state.editSelection.mode;
export const selectEditSelectedCount = (state: FormBuilderStore) =>
  state.editSelection.selectedItems.length;

// Clipboard
export const selectClipboard = (state: FormBuilderStore) => state.clipboard;
export const selectClipboardItems = (state: FormBuilderStore) =>
  state.clipboard.items;
export const selectClipboardOperation = (state: FormBuilderStore) =>
  state.clipboard.operation;
export const selectHasClipboard = (state: FormBuilderStore) =>
  state.clipboard.items.length > 0;

//. Histórico
export const selectHistory = (state: FormBuilderStore) => state.history;
export const selectHistoryPast = (state: FormBuilderStore) => state.history.past;
export const selectHistoryFuture = (state: FormBuilderStore) => state.history.future;
export const selectCanUndo = (state: FormBuilderStore) => state.history.past.length > 0;
export const selectCanRedo = (state: FormBuilderStore) => state.history.future.length > 0;
export const selectHistorySize = (state: FormBuilderStore) => ({
  past: state.history.past.length,
  future: state.history.future.length,
});
export const selectIsHistoryRecording = (state: FormBuilderStore) =>
  state.history.isRecording;
export const selectIsHistoryPaused = (state: FormBuilderStore) =>
  state.history.isPaused;

// Estatísticas do formulário
export const selectFormStats = (state: FormBuilderStore) => {
  const sections = state.sections.sections;

  let totalQuestions = 0;
  let totalTitleDescriptions = 0;
  let totalImages = 0;
  let totalVideos = 0;

  sections.forEach((section) => {
    section.content.forEach((item) => {
      if (item.type === "question") totalQuestions++;
      else if (item.type === "title-description") totalTitleDescriptions++;
      else if (item.type === "image") totalImages++;
      else if (item.type === "video") totalVideos++;
    });
  });

  return {
    totalSections: sections.length,
    totalQuestions,
    totalTitleDescriptions,
    totalImages,
    totalVideos,
    totalContent: totalQuestions + totalTitleDescriptions + totalImages + totalVideos,
  };
};
