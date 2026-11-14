import type { StateCreator } from "zustand";
import type { FormBuilderStore, UISlice, UIActions } from "../types";

const initialState: UISlice = {
  isLoading: false,
  isLoadingRelated: false,
  isSaving: false,
  formNotFound: false,
  selectedItem: null,
  selectedQuestionOption: null, // ← NOVO
  isDirty: false,
  hasUnsavedChanges: false,
  error: null,
  canEditStructure: true,
};

/**
 * Helper interno: Busca sectionId de uma questão
 */
function findSectionIdForQuestion(
  sections: FormBuilderStore["sections"]["sections"],
  questionId: string
): string | null {
  for (const section of sections) {
    const hasQuestion = section.content.some(
      (content) => content.id === questionId && content.type === "question"
    );
    if (hasQuestion) {
      return section.id;
    }
  }
  return null;
}

// Slice de UI com suporte a opções
export const createUISlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { ui: UISlice } & UIActions
> = (set, get) => ({
  ui: initialState,

  setLoading: (loading) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isLoading: loading,
      },
    }));
  },

  setLoadingRelated: (loading) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isLoadingRelated: loading,
      },
    }));
  },

  setSaving: (saving) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isSaving: saving,
      },
    }));
  },

  setFormNotFound: (notFound) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        formNotFound: notFound,
      },
    }));
  },

  selectItem: (item) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: item,
        // Limpa seleção de opção ao selecionar outro item
        selectedQuestionOption: null,
      },
    }));
  },

  selectSection: (sectionId) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: {
          id: sectionId,
          type: "section",
          sectionId: null,
        },
        selectedQuestionOption: null,
      },
    }));
  },

  selectQuestion: (sectionId, questionId) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: {
          id: questionId,
          type: "question",
          sectionId,
        },
        // Mantém selectedQuestionOption se for da mesma questão
        selectedQuestionOption:
          state.ui.selectedQuestionOption?.questionId === questionId
            ? state.ui.selectedQuestionOption
            : null,
      },
    }));
  },

  selectTitleDescription: (sectionId, itemId) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: {
          id: itemId,
          type: "title-description",
          sectionId,
        },
        selectedQuestionOption: null,
      },
    }));
  },

  selectVideo: (sectionId, itemId) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: {
          id: itemId,
          type: "video",
          sectionId,
        },
        selectedQuestionOption: null,
      },
    }));
  },

  selectImage: (sectionId, itemId) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: {
          id: itemId,
          type: "image",
          sectionId,
        },
        selectedQuestionOption: null,
      },
    }));
  },

  setDirty: (dirty) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isDirty: dirty,
        hasUnsavedChanges: dirty,
      },
    }));
  },

  setError: (error) => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        error,
      },
    }));
  },

  clearSelection: () => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedItem: null,
        selectedQuestionOption: null,
      },
    }));
  },

  selectQuestionOption: (option) => {
    console.log("Selecionando opção de questão: ", option);
    if (!option) {
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          selectedQuestionOption: null,
        },
      }));
      return;
    }

    // Busca o sectionId automaticamente
    const sectionId = findSectionIdForQuestion(
      get().sections.sections,
      option.questionId
    );

    if (!sectionId) {
      console.warn(
        `Questão ${option.questionId} não encontrada em nenhuma seção`
      );
      return;
    }

    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedQuestionOption: option,
        // Garante que a questão pai está selecionada
        selectedItem: {
          id: option.questionId,
          type: "question",
          sectionId,
        },
      },
    }));
  },

  clearQuestionOptionSelection: () => {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        selectedQuestionOption: null,
      },
    }));
  },

  hasQuestionOptionSelected: () => {
    return get().ui.selectedQuestionOption !== null;
  },

  getSelectedQuestionOption: () => {
    return get().ui.selectedQuestionOption;
  },

  findSectionIdByQuestionId: (questionId) => {
    return findSectionIdForQuestion(get().sections.sections, questionId);
  },

  // Queries

  getTotalItemsCount: () => {
    const { sections } = get().sections;

    let count = sections.length;

    sections.forEach((section) => {
      count += section.content.length;
    });

    return count;
  },

  getSectionsCount: () => {
    return get().sections.sections.length;
  },

  getSectionContentCount: (sectionId: string) => {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    return section?.content.length ?? 0;
  },

  getTotalContentCount: () => {
    const { sections } = get().sections;
    return sections.reduce((sum, section) => sum + section.content.length, 0);
  },

  isFormEmpty: () => {
    return get().sections.sections.length === 0;
  },

  isSectionEmpty: (sectionId: string) => {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    return section ? section.content.length === 0 : true;
  },
});

// Reset do slice
export const resetUISlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    ui: { ...initialState },
  }));
};
