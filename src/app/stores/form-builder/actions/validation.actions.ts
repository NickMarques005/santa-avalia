import type { StateCreator } from "zustand";
import type { FormBuilderStore, ValidationActions } from "../types";

/**
 * Actions relacionadas a validação do formulário
 */
export const createValidationActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  ValidationActions
> = (set, get) => ({
  /**
   * Valida o formulário completo
   */
  validateForm: () => {
    const errors: string[] = [];
    const { sections } = get().sections;
    const formData = get().formData;

    // Verifica se form existe
    if (!formData) {
      errors.push("Nenhum formulário carregado");
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          error: new Error(errors[0]),
        },
      }));
      return false;
    }

    // Valida título
    if (!formData.title || formData.title.trim().length === 0) {
      errors.push("O formulário precisa ter um título");
    }

    // Valida seções
    if (sections.length === 0) {
      errors.push("O formulário precisa ter pelo menos uma seção");
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          error: new Error(errors[0]),
        },
      }));
      return false;
    }

    // Valida questões
    const hasQuestions = sections.some((s) => s.questions.length > 0);
    if (!hasQuestions) {
      errors.push("O formulário precisa ter pelo menos uma questão");
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          error: new Error(errors[0]),
        },
      }));
      return false;
    }

    // Valida cada seção
    for (const section of sections) {
      if (!section.title || section.title.trim().length === 0) {
        errors.push(`Seção #${section.order + 1} precisa ter um título`);
      }

      // Valida questões da seção
      for (const question of section.questions) {
        if (!question.question || question.question.trim().length === 0) {
          errors.push(
            `Questão #${question.order + 1} da seção "${
              section.title
            }" precisa ter um texto`
          );
        }

        // Valida opções de questões do tipo choice
        if (
          (question.type === "multiple_choice" ||
            question.type === "checkboxes" ||
            question.type === "dropdown") &&
          question.options
        ) {
          if (question.options.length < 2) {
            errors.push(
              `Questão "${question.question}" precisa ter pelo menos 2 opções`
            );
          }

          const emptyOptions = question.options.filter(
            (opt) => !opt.label || opt.label.trim().length === 0
          );
          if (emptyOptions.length > 0) {
            errors.push(`Questão "${question.question}" tem opções sem texto`);
          }
        }

        // Valida grid
        if (
          (question.type === "multiple_choice_grid" ||
            question.type === "checkbox_grid") &&
          question.grid
        ) {
          if (
            question.grid.rows.length === 0 ||
            question.grid.cols.length === 0
          ) {
            errors.push(
              `Questão "${question.question}" precisa ter linhas e colunas definidas`
            );
          }
        }
      }
    }

    if (errors.length > 0) {
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          error: new Error(errors[0]),
        },
      }));
      return false;
    }

    // Limpa erro se tudo estiver válido
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        error: null,
      },
    }));

    return true;
  },

  /**
   * Valida uma seção específica
   */
  validateSection: (sectionId: string) => {
    const section = get().getSectionById(sectionId);

    if (!section) {
      return false;
    }

    if (!section.title || section.title.trim().length === 0) {
      return false;
    }

    if (section.questions.length === 0) {
      return false;
    }

    return true;
  },

  /**
   * Valida uma questão específica
   */
  validateQuestion: (sectionId: string, questionId: string) => {
    const question = get().getQuestionById(sectionId, questionId);

    if (!question) {
      return false;
    }

    if (!question.question || question.question.trim().length === 0) {
      return false;
    }

    // Valida opções se for questão de múltipla escolha
    if (
      (question.type === "multiple_choice" ||
        question.type === "checkboxes" ||
        question.type === "dropdown") &&
      question.options
    ) {
      if (question.options.length < 2) {
        return false;
      }

      const hasEmptyOptions = question.options.some(
        (opt) => !opt.label || opt.label.trim().length === 0
      );
      if (hasEmptyOptions) {
        return false;
      }
    }

    return true;
  },

  /**
   * Retorna lista de erros de validação
   */
  getValidationErrors: () => {
    const errors: string[] = [];
    const { sections } = get().sections;
    const formData = get().formData;

    // Verifica se form existe
    if (!formData) {
      errors.push("Nenhum formulário carregado");
      return errors;
    }

    if (!formData.title || formData.title.trim().length === 0) {
      errors.push("O formulário precisa ter um título");
    }

    if (sections.length === 0) {
      errors.push("O formulário precisa ter pelo menos uma seção");
    }

    const hasQuestions = sections.some((s) => s.questions.length > 0);
    if (!hasQuestions) {
      errors.push("O formulário precisa ter pelo menos uma questão");
    }

    sections.forEach((section) => {
      if (!section.title || section.title.trim().length === 0) {
        errors.push(`Seção #${section.order + 1} precisa ter um título`);
      }

      section.questions.forEach((question) => {
        if (!question.question || question.question.trim().length === 0) {
          errors.push(
            `Questão #${question.order + 1} da seção "${
              section.title
            }" precisa ter um texto`
          );
        }
      });
    });

    return errors;
  },
});
