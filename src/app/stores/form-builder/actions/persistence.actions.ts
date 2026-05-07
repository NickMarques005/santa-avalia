import type { StateCreator } from "zustand";
import type {
  FormBuilderStore,
  PersistenceActions,
  PersistenceMetadata,
} from "../types";

// Metadata de persistência (não faz parte do state principal)
const persistenceMetadata: PersistenceMetadata = {
  lastSavedAt: null,
  autoSaveEnabled: true,
  saveInterval: 5000, // 5 segundos
};

// Actions relacionadas a persistência e auto-save
export const createPersistenceActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  PersistenceActions
> = (set, get) => ({
  // Salva as mudanças do formulário
  saveChanges: async () => {
    const state = get();
    const formData = state.formData;

    console.log("🔄 Salvando alterações...");

    // Verifica se form existe e tem mudanças
    if (!formData?.id || !state.ui.hasUnsavedChanges) {
      console.warn("⚠️ Nada para salvar");
      return;
    }

    console.log(" Dados a serem salvos:", {
      title: formData.title,
      description: formData.description,
      sectionsCount: formData.sections?.length,
      sections: formData.sections,
    });

    try {
      set((s) => ({
        ...s,
        ui: {
          ...s.ui,
          isSaving: true,
          error: null,
        },
      }));

      // Simula salvamento na API
      await new Promise((resolve) => setTimeout(resolve, 500));

      // TODO: Implementar chamada real à API
      // const response = await updateFormAPI({
      //   formId: formData.id,
      //   title: formData.title,
      //   description: formData.description,
      //   sections: formData.sections, // Agora está sincronizado!
      //   header: formData.header,
      //   status: formData.status,
      // });

      const now = new Date().toISOString();
      persistenceMetadata.lastSavedAt = now;

      set((s) => ({
        ...s,
        formData: s.formData ? {
          ...s.formData,
          updatedAt: now,
        } : null,
        ui: {
          ...s.ui,
          isSaving: false,
          isDirty: false,
          hasUnsavedChanges: false,
        },
      }));

      console.log("✅ Formulário salvo com sucesso!");
    } catch (error) {
      set((s) => ({
        ...s,
        ui: {
          ...s.ui,
          isSaving: false,
          error: error instanceof Error ? error : new Error(String(error)),
        },
      }));
      console.error("❌ Erro ao salvar:", error);
      throw error;
    }
  },

  discardChanges: () => {
    const formData = get().formData;

    if (formData?.id) {
      // Recarrega o formulário do servidor
      get()
        .loadForm(formData.id)
        .catch((error) => {
          console.error("Erro ao descartar mudanças:", error);
        });
    } else {
      // Reseta para formulário vazio
      get().reset();
    }
  },

  enableAutoSave: () => {
    persistenceMetadata.autoSaveEnabled = true;
    console.log("✅ Auto-save habilitado");
  },

  disableAutoSave: () => {
    persistenceMetadata.autoSaveEnabled = false;
    console.log("⏸️ Auto-save desabilitado");
  },

  getLastSavedAt: () => {
    return persistenceMetadata.lastSavedAt;
  },
});

// Getters para metadata de persistência
export const getPersistenceMetadata = (): PersistenceMetadata => {
  return { ...persistenceMetadata };
};

export const isAutoSaveEnabled = (): boolean => {
  return persistenceMetadata.autoSaveEnabled;
};

export const getSaveInterval = (): number => {
  return persistenceMetadata.saveInterval;
};

export const getLastSavedAt = (): string | null => {
  return persistenceMetadata.lastSavedAt;
};