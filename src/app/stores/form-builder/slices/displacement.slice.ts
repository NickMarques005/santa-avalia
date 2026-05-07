import type { StateCreator } from "zustand";
import type { DisplacementActions, FormBuilderStore } from "../types";
import type { FormQuestion } from "@/shared/types/features/form/form-content.types";
import { findSectionIdForQuestion } from "../helpers/form-query.helpers";
import { reorderArrayItem } from "@/shared/utils/array/array.displacement";

// Slice de deslocamento
export const createDisplacementSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  DisplacementActions
> = (set, get) => ({
  // ===== DISPLACEMENT DE ITENS (EXISTENTE) =====

  moveSelectedItemUp: function () {
    const { selectedItem } = get().ui;
    const { sections } = get().sections;

    if (!selectedItem) {
      console.warn("Nenhum item selecionado para mover");
      return false;
    }

    // CASO 1: Mover seção para cima
    if (selectedItem.type === "section") {
      const currentIndex = sections.findIndex((s) => s.id === selectedItem.id);

      if (currentIndex <= 0) {
        console.log("Seção já está no topo");
        return false;
      }

      get().moveSection(selectedItem.id, currentIndex - 1);
      console.log(`Seção "${selectedItem.id}" movida para cima`);
      return true;
    }

    // CASO 2: Mover conteúdo para cima
    const currentSection = sections.find(
      (s) => s.id === selectedItem.sectionId
    );
    if (!currentSection) return false;

    const contentIndex = currentSection.content.findIndex(
      (c) => c.id === selectedItem.id
    );

    if (contentIndex === -1) return false;

    if (contentIndex > 0) {
      get().moveContent(
        selectedItem.sectionId!,
        selectedItem.id,
        contentIndex - 1
      );
      console.log(
        `Conteúdo "${selectedItem.id}" movido para cima (mesma seção)`
      );
      return true;
    }

    const sectionIndex = sections.indexOf(currentSection);

    if (sectionIndex === 0) {
      console.log("Conteúdo já está no topo do formulário");
      return false;
    }

    const previousSection = sections[sectionIndex - 1];
    const targetIndex = previousSection.content.length;

    get().moveContentToSection(
      selectedItem.id,
      previousSection.id,
      targetIndex
    );
    console.log(`Conteúdo "${selectedItem.id}" movido para seção anterior`);
    return true;
  },

  moveSelectedItemDown: function () {
    const { selectedItem } = get().ui;
    const { sections } = get().sections;

    if (!selectedItem) {
      console.warn("Nenhum item selecionado para mover");
      return false;
    }

    // CASO 1: Mover seção para baixo
    if (selectedItem.type === "section") {
      const currentIndex = sections.findIndex((s) => s.id === selectedItem.id);

      if (currentIndex === -1 || currentIndex >= sections.length - 1) {
        console.log("Seção já está no final");
        return false;
      }

      get().moveSection(selectedItem.id, currentIndex + 1);
      console.log(`Seção "${selectedItem.id}" movida para baixo`);
      return true;
    }

    // CASO 2: Mover conteúdo para baixo
    const currentSection = sections.find(
      (s) => s.id === selectedItem.sectionId
    );
    if (!currentSection) return false;

    const contentIndex = currentSection.content.findIndex(
      (c) => c.id === selectedItem.id
    );

    if (contentIndex === -1) return false;

    if (contentIndex < currentSection.content.length - 1) {
      get().moveContent(
        selectedItem.sectionId!,
        selectedItem.id,
        contentIndex + 1
      );
      console.log(
        `Conteúdo "${selectedItem.id}" movido para baixo (mesma seção)`
      );
      return true;
    }

    const sectionIndex = sections.indexOf(currentSection);

    if (sectionIndex >= sections.length - 1) {
      console.log("Conteúdo já está no final do formulário");
      return false;
    }

    const nextSection = sections[sectionIndex + 1];
    const targetIndex = 0;

    get().moveContentToSection(selectedItem.id, nextSection.id, targetIndex);
    console.log(`Conteúdo "${selectedItem.id}" movido para próxima seção`);
    return true;
  },

  canMoveSelectedItemUp: function () {
    const { selectedItem } = get().ui;
    const { sections } = get().sections;

    if (!selectedItem) return false;

    if (selectedItem.type === "section") {
      const currentIndex = sections.findIndex((s) => s.id === selectedItem.id);
      return currentIndex > 0;
    }

    const currentSection = sections.find(
      (s) => s.id === selectedItem.sectionId
    );
    if (!currentSection) return false;

    const contentIndex = currentSection.content.findIndex(
      (c) => c.id === selectedItem.id
    );

    if (contentIndex === -1) return false;

    if (contentIndex > 0) return true;

    const sectionIndex = sections.indexOf(currentSection);
    return sectionIndex > 0;
  },

  canMoveSelectedItemDown: function () {
    const { selectedItem } = get().ui;
    const { sections } = get().sections;

    if (!selectedItem) return false;

    if (selectedItem.type === "section") {
      const currentIndex = sections.findIndex((s) => s.id === selectedItem.id);
      return currentIndex !== -1 && currentIndex < sections.length - 1;
    }

    const currentSection = sections.find(
      (s) => s.id === selectedItem.sectionId
    );
    if (!currentSection) return false;

    const contentIndex = currentSection.content.findIndex(
      (c) => c.id === selectedItem.id
    );

    if (contentIndex === -1) return false;

    if (contentIndex < currentSection.content.length - 1) return true;

    const sectionIndex = sections.indexOf(currentSection);
    return sectionIndex < sections.length - 1;
  },

  // ===== DISPLACEMENT DE OPÇÕES =====

  moveSelectedQuestionOptionUp: function () {
    const selectedOption = get().ui.selectedQuestionOption;
    if (!selectedOption) {
      console.warn("Nenhuma opção selecionada para mover");
      return false;
    }

    // Busca o sectionId automaticamente
    const { sections } = get().sections;
    const sectionId = findSectionIdForQuestion(
      sections,
      selectedOption.questionId
    );

    if (!sectionId) {
      console.warn(`Questão ${selectedOption.questionId} não encontrada`);
      return false;
    }

    const section = sections.find((s) => s.id === sectionId);
    if (!section) return false;

    const question = section.content.find(
      (c) => c.id === selectedOption.questionId && c.type === "question"
    ) as FormQuestion | undefined;

    if (!question) return false;

    // CASO 1: Opção de choice (multiple choice, checkbox, dropdown)
    if (selectedOption.optionType === "choice" && question.options) {
      const currentIndex = question.options.findIndex(
        (opt) => opt.id === selectedOption.optionId
      );

      if (currentIndex <= 0) {
        console.log("Opção já está no topo");
        return false;
      }

      const newOptions = reorderArrayItem(
        question.options,
        currentIndex,
        currentIndex - 1
      );

      get().updateQuestion(sectionId, selectedOption.questionId, {
        options: newOptions,
      });

      console.log(`Opção "${selectedOption.optionId}" movida para cima`);
      return true;
    }

    // CASO 2: Linha de grid
    if (selectedOption.optionType === "grid-row" && question.grid) {
      const currentIndex = question.grid.rows.findIndex(
        (row) => row === selectedOption.optionId
      );

      if (currentIndex <= 0) {
        console.log("Linha já está no topo");
        return false;
      }

      const newRows = reorderArrayItem(
        question.grid.rows,
        currentIndex,
        currentIndex - 1
      );

      get().updateQuestion(sectionId, selectedOption.questionId, {
        grid: { ...question.grid, rows: newRows },
      });

      console.log(`Linha "${selectedOption.optionId}" movida para cima`);
      return true;
    }

    // CASO 3: Coluna de grid
    if (selectedOption.optionType === "grid-col" && question.grid) {
      const currentIndex = question.grid.cols.findIndex(
        (col) => col === selectedOption.optionId
      );

      if (currentIndex <= 0) {
        console.log("Coluna já está no topo");
        return false;
      }

      const newCols = reorderArrayItem(
        question.grid.cols,
        currentIndex,
        currentIndex - 1
      );

      get().updateQuestion(sectionId, selectedOption.questionId, {
        grid: { ...question.grid, cols: newCols },
      });

      console.log(`Coluna "${selectedOption.optionId}" movida para cima`);
      return true;
    }

    return false;
  },

  moveSelectedQuestionOptionDown: function () {
    const selectedOption = get().ui.selectedQuestionOption;
    if (!selectedOption) {
      console.warn("Nenhuma opção selecionada para mover");
      return false;
    }

    // Busca o sectionId automaticamente
    const { sections } = get().sections;
    const sectionId = findSectionIdForQuestion(
      sections,
      selectedOption.questionId
    );

    if (!sectionId) {
      console.warn(`Questão ${selectedOption.questionId} não encontrada`);
      return false;
    }

    const section = sections.find((s) => s.id === sectionId);
    if (!section) return false;

    const question = section.content.find(
      (c) => c.id === selectedOption.questionId && c.type === "question"
    ) as FormQuestion | undefined;

    if (!question) return false;

    // CASO 1: Opção de choice
    if (selectedOption.optionType === "choice" && question.options) {
      const currentIndex = question.options.findIndex(
        (opt) => opt.id === selectedOption.optionId
      );

      if (currentIndex === -1 || currentIndex >= question.options.length - 1) {
        console.log("Opção já está no final");
        return false;
      }

      const newOptions = reorderArrayItem(
        question.options,
        currentIndex,
        currentIndex + 1
      );

      get().updateQuestion(sectionId, selectedOption.questionId, {
        options: newOptions,
      });

      console.log(`Opção "${selectedOption.optionId}" movida para baixo`);
      return true;
    }

    // CASO 2: Linha de grid
    if (selectedOption.optionType === "grid-row" && question.grid) {
      const currentIndex = question.grid.rows.findIndex(
        (row) => row === selectedOption.optionId
      );

      if (
        currentIndex === -1 ||
        currentIndex >= question.grid.rows.length - 1
      ) {
        console.log("Linha já está no final");
        return false;
      }

      const newRows = reorderArrayItem(
        question.grid.rows,
        currentIndex,
        currentIndex + 1
      );

      get().updateQuestion(sectionId, selectedOption.questionId, {
        grid: { ...question.grid, rows: newRows },
      });

      console.log(`Linha "${selectedOption.optionId}" movida para baixo`);
      return true;
    }

    // CASO 3: Coluna de grid
    if (selectedOption.optionType === "grid-col" && question.grid) {
      const currentIndex = question.grid.cols.findIndex(
        (col) => col === selectedOption.optionId
      );

      if (
        currentIndex === -1 ||
        currentIndex >= question.grid.cols.length - 1
      ) {
        console.log("Coluna já está no final");
        return false;
      }

      const newCols = reorderArrayItem(
        question.grid.cols,
        currentIndex,
        currentIndex + 1
      );

      get().updateQuestion(sectionId, selectedOption.questionId, {
        grid: { ...question.grid, cols: newCols },
      });

      console.log(`Coluna "${selectedOption.optionId}" movida para baixo`);
      return true;
    }

    return false;
  },

  canMoveSelectedQuestionOptionUp: function () {
    const selectedOption = get().ui.selectedQuestionOption;
    if (!selectedOption) return false;

    const { sections } = get().sections;
    const sectionId = findSectionIdForQuestion(
      sections,
      selectedOption.questionId
    );
    if (!sectionId) return false;

    const section = sections.find((s) => s.id === sectionId);
    if (!section) return false;

    const question = section.content.find(
      (c) => c.id === selectedOption.questionId && c.type === "question"
    ) as FormQuestion | undefined;

    if (!question) return false;

    // Choice option
    if (selectedOption.optionType === "choice" && question.options) {
      const currentIndex = question.options.findIndex(
        (opt) => opt.id === selectedOption.optionId
      );
      return currentIndex > 0;
    }

    // Grid row
    if (selectedOption.optionType === "grid-row" && question.grid) {
      const currentIndex = question.grid.rows.findIndex(
        (row) => row === selectedOption.optionId
      );
      return currentIndex > 0;
    }

    // Grid col
    if (selectedOption.optionType === "grid-col" && question.grid) {
      const currentIndex = question.grid.cols.findIndex(
        (col) => col === selectedOption.optionId
      );
      return currentIndex > 0;
    }

    return false;
  },

  canMoveSelectedQuestionOptionDown: function () {
    const selectedOption = get().ui.selectedQuestionOption;
    if (!selectedOption) return false;

    const { sections } = get().sections;
    const sectionId = findSectionIdForQuestion(
      sections,
      selectedOption.questionId
    );
    if (!sectionId) return false;

    const section = sections.find((s) => s.id === sectionId);
    if (!section) return false;

    const question = section.content.find(
      (c) => c.id === selectedOption.questionId && c.type === "question"
    ) as FormQuestion | undefined;

    if (!question) return false;

    // Choice option
    if (selectedOption.optionType === "choice" && question.options) {
      const currentIndex = question.options.findIndex(
        (opt) => opt.id === selectedOption.optionId
      );
      return currentIndex !== -1 && currentIndex < question.options.length - 1;
    }

    // Grid row
    if (selectedOption.optionType === "grid-row" && question.grid) {
      const currentIndex = question.grid.rows.findIndex(
        (row) => row === selectedOption.optionId
      );
      return (
        currentIndex !== -1 && currentIndex < question.grid.rows.length - 1
      );
    }

    // Grid col
    if (selectedOption.optionType === "grid-col" && question.grid) {
      const currentIndex = question.grid.cols.findIndex(
        (col) => col === selectedOption.optionId
      );
      return (
        currentIndex !== -1 && currentIndex < question.grid.cols.length - 1
      );
    }

    return false;
  },
});
