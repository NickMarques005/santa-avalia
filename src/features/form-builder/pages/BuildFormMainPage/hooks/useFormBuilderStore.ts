import { create } from "zustand";
import { nanoid } from "nanoid";
import {
  FormSection,
  FormQuestion,
  FormQuestionType,
} from "@/shared/types/features/form/form.types";

interface FormBuilderState {
  // Estado do formulário
  formId: string | null;
  title: string;
  description: string;
  sections: FormSection[];

  // UI state
  selectedSectionId: string | null;
  selectedQuestionId: string | null;
  isDirty: boolean;

  // Actions - Seções
  addSection: (title?: string, order?: number) => void;
  updateSection: (sectionId: string, updates: Partial<FormSection>) => void;
  removeSection: (sectionId: string) => void;
  duplicateSection: (sectionId: string) => void;
  reorderSections: (newOrder: string[]) => void;

  // Actions - Questões
  addQuestion: (
    sectionId: string,
    type: FormQuestionType,
    order?: number
  ) => void;
  updateQuestion: (
    sectionId: string,
    questionId: string,
    updates: Partial<FormQuestion>
  ) => void;
  removeQuestion: (sectionId: string, questionId: string) => void;
  duplicateQuestion: (sectionId: string, questionId: string) => void;
  reorderQuestions: (sectionId: string, newOrder: string[]) => void;

  // Actions - Form
  setFormData: (data: {
    title?: string;
    description?: string;
    sections?: FormSection[];
  }) => void;
  resetForm: () => void;

  // Actions - Selection
  selectSection: (sectionId: string | null) => void;
  selectQuestion: (questionId: string | null) => void;
}

// Template padrão para novas questões
const createQuestionTemplate = (
  type: FormQuestionType,
  order: number
): FormQuestion => {
  const baseQuestion: FormQuestion = {
    id: nanoid(),
    question: "Pergunta sem título",
    type,
    isRequired: false,
    order,
  };

  // Configurações específicas por tipo
  switch (type) {
    case "multiple_choice":
    case "checkboxes":
    case "dropdown":
      return {
        ...baseQuestion,
        options: [
          { id: nanoid(), label: "Opção 1" },
          { id: nanoid(), label: "Opção 2" },
          { id: nanoid(), label: "Opção 3" },
        ],
      };

    case "linear_scale":
      return {
        ...baseQuestion,
        scale: {
          min: 0,
          max: 10,
          step: 1,
          minLabel: "Mínimo",
          maxLabel: "Máximo",
        },
      };

    case "rating":
      return {
        ...baseQuestion,
        scale: {
          min: 1,
          max: 5,
          step: 1,
        },
      };

    case "grid_multiple":
    case "grid_checkbox":
      return {
        ...baseQuestion,
        grid: {
          rows: ["Linha 1", "Linha 2"],
          cols: ["Coluna 1", "Coluna 2", "Coluna 3"],
        },
      };

    case "file_upload":
      return {
        ...baseQuestion,
        fileConfig: {
          maxFiles: 1,
          allowedTypes: ["image/*", "application/pdf"],
          maxSizeMB: 5,
        },
      };

    default:
      return baseQuestion;
  }
};

export const useFormBuilderStore = create<FormBuilderState>((set, get) => ({
  // Estado inicial
  formId: null,
  title: "Formulário sem título",
  description: "",
  sections: [],
  selectedSectionId: null,
  selectedQuestionId: null,
  isDirty: false,

  // Seções
  addSection: (title = "Nova seção", order) => {
    const sections = get().sections;
    const newOrder = order ?? sections.length;

    const newSection: FormSection = {
      id: nanoid(),
      title,
      order: newOrder,
      questions: [],
    };

    set({
      sections: [...sections, newSection],
      isDirty: true,
    });
  },

  updateSection: (sectionId, updates) => {
    set((state) => ({
      sections: state.sections.map((s) =>
        s.id === sectionId ? { ...s, ...updates } : s
      ),
      isDirty: true,
    }));
  },

  removeSection: (sectionId) => {
    set((state) => ({
      sections: state.sections.filter((s) => s.id !== sectionId),
      selectedSectionId:
        state.selectedSectionId === sectionId ? null : state.selectedSectionId,
      isDirty: true,
    }));
  },

  duplicateSection: (sectionId) => {
    const section = get().sections.find((s) => s.id === sectionId);
    if (!section) return;

    const duplicated: FormSection = {
      ...section,
      id: nanoid(),
      title: `${section.title} (cópia)`,
      questions: section.questions.map((q) => ({
        ...q,
        id: nanoid(),
      })),
      order: get().sections.length,
    };

    set((state) => ({
      sections: [...state.sections, duplicated],
      isDirty: true,
    }));
  },

  reorderSections: (newOrder) => {
    const sections = get().sections;
    const reordered = newOrder
      .map((id) => sections.find((s) => s.id === id))
      .filter(Boolean)
      .map((s, idx) => ({ ...s!, order: idx }));

    set({ sections: reordered, isDirty: true });
  },

  // Questões
  addQuestion: (sectionId, type, order) => {
    set((state) => {
      const section = state.sections.find((s) => s.id === sectionId);
      if (!section) return state;

      const newOrder = order ?? section.questions.length;
      const newQuestion = createQuestionTemplate(type, newOrder);

      return {
        sections: state.sections.map((s) =>
          s.id === sectionId
            ? { ...s, questions: [...s.questions, newQuestion] }
            : s
        ),
        isDirty: true,
      };
    });
  },

  updateQuestion: (sectionId, questionId, updates) => {
    set((state) => ({
      sections: state.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              questions: s.questions.map((q) =>
                q.id === questionId ? { ...q, ...updates } : q
              ),
            }
          : s
      ),
      isDirty: true,
    }));
  },

  removeQuestion: (sectionId, questionId) => {
    set((state) => ({
      sections: state.sections.map((s) =>
        s.id === sectionId
          ? { ...s, questions: s.questions.filter((q) => q.id !== questionId) }
          : s
      ),
      selectedQuestionId:
        state.selectedQuestionId === questionId
          ? null
          : state.selectedQuestionId,
      isDirty: true,
    }));
  },

  duplicateQuestion: (sectionId, questionId) => {
    set((state) => {
      const section = state.sections.find((s) => s.id === sectionId);
      const question = section?.questions.find((q) => q.id === questionId);
      if (!section || !question) return state;

      const duplicated: FormQuestion = {
        ...question,
        id: nanoid(),
        question: `${question.question} (cópia)`,
        order: section.questions.length,
      };

      return {
        sections: state.sections.map((s) =>
          s.id === sectionId
            ? { ...s, questions: [...s.questions, duplicated] }
            : s
        ),
        isDirty: true,
      };
    });
  },

  reorderQuestions: (sectionId, newOrder) => {
    set((state) => ({
      sections: state.sections.map((s) => {
        if (s.id !== sectionId) return s;

        const reordered = newOrder
          .map((id) => s.questions.find((q) => q.id === id))
          .filter(Boolean)
          .map((q, idx) => ({ ...q!, order: idx }));

        return { ...s, questions: reordered };
      }),
      isDirty: true,
    }));
  },

  // Form
  setFormData: (data) => {
    set((state) => ({
      ...state,
      ...data,
    }));
  },

  resetForm: () => {
    set({
      formId: null,
      title: "Formulário sem título",
      description: "",
      sections: [],
      selectedSectionId: null,
      selectedQuestionId: null,
      isDirty: false,
    });
  },

  // Selection
  selectSection: (sectionId) => {
    set({ selectedSectionId: sectionId, selectedQuestionId: null });
  },

  selectQuestion: (questionId) => {
    set({ selectedQuestionId: questionId });
  },
}));
