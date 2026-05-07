import { nanoid } from "nanoid";
import type { StateCreator } from "zustand";
import {
  getDefaultEndAction,
  type FormSection,
} from "@/shared/types/features/form/form.types";
import type {
  FormBuilderStore,
  SectionsSlice,
  SectionsActions,
} from "../types";
import { recordHistory } from "../middlewares/history.middleware";
import { updateStateWithSections } from "../helpers/form-sync.helpers";

const initialState: SectionsSlice = {
  sections: [],
};

export const createSectionsSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { sections: SectionsSlice } & SectionsActions
> = (set, get) => ({
  sections: initialState,

  // Adiciona uma nova seção
  addSection: function (title = "Nova seção", order, recordToHistory = true) {
    const { sections } = get().sections;
    const newOrder = order ?? sections.length;

    const newSection: FormSection = {
      id: nanoid(),
      title,
      order: newOrder,
      content: [],
    };

    const updatedSections = [...sections, newSection];

    set((state) => updateStateWithSections(state, updatedSections));

    if (recordToHistory) {
      recordHistory(get(), "addSection", [title, order], newSection.id);
    }
    return newSection.id;
  },

  // Adiciona uma nova seção após outra
  addSectionAfter: function (
    afterSectionId,
    title = "Nova seção",
    recordToHistory = true,
  ) {
    const { sections } = get().sections;
    const afterIndex = sections.findIndex((s) => s.id === afterSectionId);

    if (afterIndex === -1) {
      return get().addSection(title, undefined, recordToHistory);
    }

    const newSection: FormSection = {
      id: nanoid(),
      title,
      order: afterIndex + 1,
      content: [],
    };

    const updatedSections = [
      ...sections.slice(0, afterIndex + 1),
      newSection,
      ...sections.slice(afterIndex + 1),
    ].map((section, index) => ({ ...section, order: index }));

    set((state) =>
      updateStateWithSections(state, updatedSections, {
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
          selectedItem: {
            id: newSection.id,
            type: "section",
            sectionId: null,
          },
        },
      }),
    );

    if (recordToHistory) {
      recordHistory(
        get(),
        "addSectionAfter",
        [afterSectionId, title],
        newSection.id,
      );
    }

    return newSection.id;
  },

  setSections: (newSections) => {
    set((state) => updateStateWithSections(state, newSections));
  },

  // Atualiza uma seção específica
  updateSection: function (sectionId, updates) {
    const updatedSections = get().sections.sections.map((section) =>
      section.id === sectionId ? { ...section, ...updates } : section,
    );

    set((state) => updateStateWithSections(state, updatedSections));

    recordHistory(get(), "updateSection", [sectionId, updates], undefined);
  },

  moveSection: function (sectionId, newIndex) {
    const { sections } = get().sections;
    const currentIndex = sections.findIndex((s) => s.id === sectionId);

    if (currentIndex === -1) {
      console.warn(`Seção com ID "${sectionId}" não encontrada`);
      return;
    }

    if (newIndex < 0 || newIndex >= sections.length) {
      console.warn(`Índice inválido: ${newIndex}`);
      return;
    }

    if (currentIndex === newIndex) {
      console.log("Seção já está na posição desejada");
      return;
    }

    // Remove a seção da posição atual
    const sectionToMove = sections[currentIndex];
    const withoutSection = sections.filter((_, i) => i !== currentIndex);

    // Insere na nova posição
    const reordered = [
      ...withoutSection.slice(0, newIndex),
      sectionToMove,
      ...withoutSection.slice(newIndex),
    ].map((section, index) => ({ ...section, order: index }));

    set((state) =>
      updateStateWithSections(state, reordered, {
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      }),
    );

    recordHistory(get(), "moveSection", [sectionId, newIndex], undefined);
  },

  // Remove uma seção específica
  removeSection: function (sectionId) {
    const state = get();
    const updatedSections = state.sections.sections
      .filter((section) => section.id !== sectionId)
      .map((section, index, array) => ({
        ...section,
        // Última seção deve ter "submit" por padrão
        endAction:
          index === array.length - 1
            ? section.endAction || "submit"
            : section.endAction,
      }));

    set((s) =>
      updateStateWithSections(s, updatedSections, {
        ui: {
          ...s.ui,
          selectedItem:
            s.ui.selectedItem?.id === sectionId ? null : s.ui.selectedItem,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      }),
    );

    recordHistory(get(), "removeSection", [sectionId], undefined);
  },

  // Remove múltiplas seções
  removeMultipleSections: function (sectionIds, recordToHistory = true) {
    if (sectionIds.length === 0) return;

    const state = get();
    const updatedSections = state.sections.sections.filter(
      (section) => !sectionIds.includes(section.id),
    );

    // Verifica se alguma section removida estava selecionada
    const selectedId = state.ui.selectedItem?.id;
    const shouldClearSelection = selectedId && sectionIds.includes(selectedId);

    set((s) =>
      updateStateWithSections(s, updatedSections, {
        ui: {
          ...s.ui,
          selectedItem: shouldClearSelection ? null : s.ui.selectedItem,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      }),
    );

    if (recordToHistory) {
      recordHistory(get(), "removeMultipleSections", [sectionIds], undefined);
      console.log(`Removidas ${sectionIds.length} section(s)`);
    }
  },

  // Duplica uma seção específica
  duplicateSection: function (sectionId) {
    const { sections } = get().sections;
    const sectionIndex = sections.findIndex((s) => s.id === sectionId);
    const section = sections[sectionIndex];

    if (!section || sectionIndex === -1) return;

    const duplicated: FormSection = {
      ...section,
      id: nanoid(),
      title: `${section.title} (cópia)`,
      content: section.content.map((item) => ({
        ...item,
        id: nanoid(),
      })),
    };

    const updatedSections = [
      ...sections.slice(0, sectionIndex + 1),
      duplicated,
      ...sections.slice(sectionIndex + 1),
    ].map((s, index) => ({ ...s, order: index }));

    set((state) =>
      updateStateWithSections(state, updatedSections, {
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
          selectedItem: {
            id: duplicated.id,
            type: "section",
            sectionId: null,
          },
        },
      }),
    );

    recordHistory(get(), "duplicateSection", [sectionId], duplicated.id);

    return duplicated.id;
  },

  // Duplica múltiplas seções
  duplicateMultipleSections: function (sectionIds, recordToHistory = true) {
    if (sectionIds.length === 0) return [];

    const { sections } = get().sections;

    // Ordena os IDs pela ordem das sections no array
    const sortedSectionIds = sectionIds.sort((a, b) => {
      const indexA = sections.findIndex((s) => s.id === a);
      const indexB = sections.findIndex((s) => s.id === b);
      return indexA - indexB;
    });

    // Encontra a última section selecionada
    const lastSelectedId = sortedSectionIds[sortedSectionIds.length - 1];
    const lastSelectedIndex = sections.findIndex(
      (s) => s.id === lastSelectedId,
    );

    if (lastSelectedIndex === -1) return [];

    // Cria todas as sections duplicadas
    const duplicatedSections: FormSection[] = [];

    for (const sectionId of sortedSectionIds) {
      const section = sections.find((s) => s.id === sectionId);
      if (section) {
        duplicatedSections.push({
          ...section,
          id: nanoid(),
          title: `${section.title || "Seção"} (cópia)`,
          order: section.order,
          content: section.content.map((content) => ({
            ...content,
            id: nanoid(),
          })),
        });
      }
    }

    if (duplicatedSections.length === 0) return [];

    // Insere todas as sections duplicadas após a última selecionada
    const updatedSections = [
      ...sections.slice(0, lastSelectedIndex + 1),
      ...duplicatedSections,
      ...sections.slice(lastSelectedIndex + 1),
    ].map((section, index) => ({ ...section, order: index }));

    // Executa ação
    set((state) =>
      updateStateWithSections(state, updatedSections, {
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      }),
    );

    const newIds = duplicatedSections.map((s) => s.id);

    // Registra no histórico somente se recordToHistory for true
    if (recordToHistory) {
      recordHistory(get(), "duplicateMultipleSections", [sectionIds], newIds);
      console.log(`Duplicadas ${duplicatedSections.length} section(s)`);
    }

    return newIds;
  },

  // Atualiza endAction de uma seção específica
  updateSectionEndAction: function (sectionId, endAction) {
    const { sections } = get().sections;

    const updatedSections = sections.map((section) =>
      section.id === sectionId ? { ...section, endAction } : section,
    );

    set((state) =>
      updateStateWithSections(state, updatedSections, {
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      }),
    );

    recordHistory(
      get(),
      "updateSectionEndAction",
      [sectionId, endAction],
      undefined,
    );
  },

  // Reseta todas endActions baseado na posição
  resetAllEndActions: function () {
    const { sections } = get().sections;

    const updatedSections = sections.map((section, index) => ({
      ...section,
      endAction: getDefaultEndAction(index, sections.length),
    }));

    set((state) => updateStateWithSections(state, updatedSections));

    recordHistory(get(), "resetAllEndActions", [], undefined);
  },

  // Obtém endAction de uma seção
  getSectionEndAction: (sectionId) => {
    const section = get().sections.sections.find((s) => s.id === sectionId);
    if (!section) return "continue";

    // Se não definido, usa padrão baseado na posição
    if (section.endAction === undefined) {
      const index = get().sections.sections.findIndex(
        (s) => s.id === sectionId,
      );
      const total = get().sections.sections.length;
      return getDefaultEndAction(index, total);
    }

    return section.endAction;
  },

  // Reordena seções baseado em um array de IDs
  reorderSections: function (sectionIds) {
    const { sections } = get().sections;

    const reordered = sectionIds
      .map((id) => sections.find((s) => s.id === id))
      .filter((section): section is FormSection => section !== undefined)
      .map((section, index, array) => ({
        ...section,
        order: index,
        endAction:
          section.endAction || getDefaultEndAction(index, array.length),
      }));

    set((state) => updateStateWithSections(state, reordered));

    recordHistory(get(), "reorderSections", [sectionIds], undefined);
  },

  getSectionById: (sectionId) => {
    return get().sections.sections.find((s) => s.id === sectionId);
  },
});

// Reseta o slice de sections para o estado inicial
export const resetSectionsSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0],
) => {
  set((state) => ({
    ...state,
    sections: { ...initialState },
  }));
};
