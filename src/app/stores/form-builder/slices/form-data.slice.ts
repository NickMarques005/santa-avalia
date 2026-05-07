import type { StateCreator } from "zustand";
import type { Form, FormHeader } from "@/shared/types/features/form/form.types";
import type {
  FormBuilderStore,
  FormDataSlice,
  FormDataActions,
} from "../types";
import { recordHistory } from "../middlewares/history.middleware";

const initialState: FormDataSlice = null;

/**
 * DEBOUNCE PARA INPUTS
 * Evita gravar cada tecla digitada no histórico
 */
let titleDebounceTimer: NodeJS.Timeout | null = null;
let descriptionDebounceTimer: NodeJS.Timeout | null = null;
let headerTitleDebounceTimer: NodeJS.Timeout | null = null;
let headerDescriptionDebounceTimer: NodeJS.Timeout | null = null;

const DEBOUNCE_DELAY = 1000; // 1 segundo

// Slice de dados do formulário
export const createFormDataSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { formData: FormDataSlice } & FormDataActions
> = (set, get) => ({
  formData: initialState,

  /**
   * Define formData completo
   * Usado ao carregar formulário do backend
   */
  setFormData: (form: Form | null) => {
    set((state) => ({
      ...state,
      formData: form,
      sections: {
        sections: form?.sections || [],
      },
    }));
  },

  // Atualiza título do formulário
  // DEBOUNCE: Grava no histórico apenas após 1s sem digitação
  updateTitle: function (title: string) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar título sem formulário carregado");
      return;
    }

    // Atualiza estado
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        title,
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico com DEBOUNCE
    if (titleDebounceTimer) {
      clearTimeout(titleDebounceTimer);
    }

    titleDebounceTimer = setTimeout(() => {
      recordHistory(get(), "updateTitle", [title], undefined);
      console.log("[updateTitle] 📝 Gravado no histórico após debounce");
    }, DEBOUNCE_DELAY);
  },

  // Atualiza descrição do formulário
  // DEBOUNCE: Grava no histórico apenas após 1s sem digitação
  updateDescription: function (description: string) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar descrição sem formulário carregado");
      return;
    }

    // Atualiza estado IMEDIATAMENTE
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        description,
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico com DEBOUNCE
    if (descriptionDebounceTimer) {
      clearTimeout(descriptionDebounceTimer);
    }

    descriptionDebounceTimer = setTimeout(() => {
      recordHistory(get(), "updateDescription", [description], undefined);
      console.log("[updateDescription] 📝 Gravado no histórico após debounce");
    }, DEBOUNCE_DELAY);
  },

  // Atualiza título do header
  // DEBOUNCE: Grava no histórico após 1s
  updateHeaderTitle: function (title: string) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar título do header sem formulário carregado");
      return;
    }

    const currentHeader = currentForm.header || { title: "" };

    // Atualiza estado IMEDIATAMENTE
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        header: {
          ...currentHeader,
          title,
        },
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico com DEBOUNCE
    if (headerTitleDebounceTimer) {
      clearTimeout(headerTitleDebounceTimer);
    }

    headerTitleDebounceTimer = setTimeout(() => {
      recordHistory(get(), "updateHeaderTitle", [title], undefined);
      console.log("[updateHeaderTitle] 📝 Gravado no histórico após debounce");
    }, DEBOUNCE_DELAY);
  },

  // Atualiza descrição do header
  // DEBOUNCE: Grava no histórico após 1s
  updateHeaderDescription: function (description?: string) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar descrição do header sem formulário carregado");
      return;
    }

    const currentHeader = currentForm.header || { title: "" };

    // Atualiza estado IMEDIATAMENTE
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        header: {
          ...currentHeader,
          description,
        },
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico com DEBOUNCE
    if (headerDescriptionDebounceTimer) {
      clearTimeout(headerDescriptionDebounceTimer);
    }

    headerDescriptionDebounceTimer = setTimeout(() => {
      recordHistory(get(), "updateHeaderDescription", [description], undefined);
      console.log("[updateHeaderDescription] 📝 Gravado no histórico após debounce");
    }, DEBOUNCE_DELAY);
  },

  // Atualiza banner do header
  updateHeaderBanner: function (bannerUrl?: string) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar banner sem formulário carregado");
      return;
    }

    const currentHeader = currentForm.header || { title: "" };

    // Atualiza estado
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        header: {
          ...currentHeader,
          bannerUrl,
        },
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico
    recordHistory(get(), "updateHeaderBanner", [bannerUrl], undefined);
  },

  // Atualiza imagem de referência do header
  updateHeaderImageReference: function (imageReferenceUrl?: string) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar imagem de referência sem formulário carregado");
      return;
    }

    const currentHeader = currentForm.header || { title: "" };

    // Atualiza estado
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        header: {
          ...currentHeader,
          imageReferenceUrl,
        },
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico
    recordHistory(get(), "updateHeaderImageReference", [imageReferenceUrl], undefined);
  },

  // Atualiza header completo
  // Usado para updates em batch
  updateHeader: function (headerUpdate: Partial<FormHeader>) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar header sem formulário carregado");
      return;
    }

    const currentHeader = currentForm.header || { title: "" };

    // Atualiza estado
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        header: {
          ...currentHeader,
          ...headerUpdate,
        },
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico
    recordHistory(get(), "updateHeader", [headerUpdate], undefined);
  },

  // Atualiza metadata do formulário
  updateMetadata: function (updates) {
    const currentForm = get().formData;

    if (!currentForm) {
      console.warn("Tentando atualizar metadata sem formulário carregado");
      return;
    }

    // Atualiza estado
    set((state) => ({
      ...state,
      formData: {
        ...currentForm,
        ...updates,
        sections: state.sections.sections,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico
    recordHistory(get(), "updateMetadata", [updates], undefined);
  },
});

// Reset do slice
// Limpa todos os timers de debounce
export const resetFormDataSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  // Limpa timers pendentes
  if (titleDebounceTimer) clearTimeout(titleDebounceTimer);
  if (descriptionDebounceTimer) clearTimeout(descriptionDebounceTimer);
  if (headerTitleDebounceTimer) clearTimeout(headerTitleDebounceTimer);
  if (headerDescriptionDebounceTimer) clearTimeout(headerDescriptionDebounceTimer);

  set((state) => ({
    ...state,
    formData: initialState,
  }));
};