import type { StateCreator } from "zustand";
import type { FormBuilderStore, ApiActions } from "../types";
import {
  fetchFormById,
  fetchRelatedEvent,
  fetchRelatedProject,
  fetchActiveCollaborators,
} from "@/shared/mocks/buildFormMockData";

/**
 * Actions relacionadas a chamadas de API
 */
export const createApiActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  ApiActions
> = (set, get) => ({
  /**
   * Carrega um formulário existente por ID
   */
  loadForm: async (formId: string) => {
    try {
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: true,
          formNotFound: false,
          error: null,
        },
      }));

      const form = await fetchFormById(formId);

      // Se form não existe, marca como não encontrado
      if (!form) {
        set((state) => ({
          ...state,
          formData: null,
          sections: { sections: [] },
          ui: {
            ...state.ui,
            isLoading: false,
            formNotFound: true, //Marca que não foi encontrado
          },
        }));
        return;
      }

      // Atualiza dados do formulário
      set((state) => ({
        ...state,
        formData: form,
        sections: {
          sections: form.sections || [],
        },
      }));

      // Inicializa tema do formulário (ou usa padrão)
      const themeToSet = form.theme || { color: "blue" };
      get().setTheme(themeToSet);

      // Carregamento de configurações
      if (form.settings) {
        console.log("Carregando settings do formulário:", form.settings);
        get().setSettings(form.settings);
      } else {
        console.log("Formulário sem settings, usando padrão");
        // Se não tem settings, usa settings default
        get().resetSettings();
      }

      // Busca dados relacionados se for event form
      if (form.type === "event") {
        await get().loadRelatedData();
        await get().loadCollaborators();
      }

      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: false,
          isDirty: false,
          hasUnsavedChanges: false,
          formNotFound: false,
        },
      }));

      console.log(
        "[setFormData] Gravando snapshot inicial do formulário adicionado!"
      );

      // Grava snapshot do estado inicial
      get().recordState({
        type: "form.load",
        timestamp: Date.now(),
        description: `Carregar formulário "${form.title}"`,
      });
    } catch (error) {
      console.error("Erro ao carregar formulário:", error);

      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: false,
          error: error instanceof Error ? error : new Error(String(error)),
        },
      }));

      throw error;
    }
  },

  /**
   * Recarrega o formulário atual
   */
  refetchForm: async () => {
    const formData = get().formData;

    if (!formData?.id) {
      console.warn("Nenhum formulário carregado para refetch");
      return;
    }

    await get().loadForm(formData.id);
  },

  loadRelatedData: async () => {
    await loadRelatedDataImpl(get, set);
  },

  loadCollaborators: async () => {
    await loadCollaboratorsImpl(get, set);
  },
});

/**
 * Implementação de loadRelatedData
 */
export const loadRelatedDataImpl = async (
  get: () => FormBuilderStore,
  set: (fn: (state: FormBuilderStore) => Partial<FormBuilderStore>) => void
) => {
  const formData = get().formData;

  if (!formData || formData.type !== "event") {
    return;
  }

  const { eventId, projectId } = formData;

  try {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isLoadingRelated: true,
      },
    }));

    const promises: Promise<void>[] = [];

    if (eventId) {
      promises.push(
        fetchRelatedEvent().then((event) => {
          get().setRelatedEvent(event);
        })
      );
    }

    if (projectId) {
      promises.push(
        fetchRelatedProject().then((project) => {
          get().setRelatedProject(project);
        })
      );
    }

    await Promise.all(promises);
  } catch (error) {
    console.error("Erro ao buscar dados relacionados:", error);
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        error: error instanceof Error ? error : new Error(String(error)),
      },
    }));
  } finally {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isLoadingRelated: false,
      },
    }));
  }
};

/**
 * Implementação de loadCollaborators
 */
export const loadCollaboratorsImpl = async (
  get: () => FormBuilderStore,
  set: (fn: (state: FormBuilderStore) => Partial<FormBuilderStore>) => void
) => {
  const formData = get().formData;

  if (!formData || formData.type !== "event") {
    return;
  }

  try {
    const collaborators = await fetchActiveCollaborators();
    get().setCollaborators(collaborators);
  } catch (error) {
    console.error("Erro ao buscar colaboradores:", error);
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        error: error instanceof Error ? error : new Error(String(error)),
      },
    }));
  }
};
