import type { StateCreator } from "zustand";
import type {
  FormBuilderStore,
  EditSelectionSlice,
  EditSelectionActions,
} from "../types";
import type { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";
import { FormSection } from "@/features/form/types/form.types";

const initialState: EditSelectionSlice = {
  mode: "single",
  selectedItems: [],
  lastSelectedId: null,
  anchorId: null, // Para range selection com Shift
};

// Helper: Cria lista flat de todos os itens na ordem do formulário
const getAllItemsFlat = (sections: FormSection[]): SelectedBuilderItem[] => {
  const items: SelectedBuilderItem[] = [];

  sections.forEach((section) => {
    // Adiciona a seção
    items.push({
      id: section.id,
      type: "section" as const,
      sectionId: null,
    });

    // Adiciona conteúdos da seção
    section.content.forEach((content) => {
      items.push({
        id: content.id,
        type: content.type,
        sectionId: section.id,
      });
    });
  });

  return items;
};

// Slice de seleção para operações de edição (copiar/colar/recortar)
export const createEditSelectionSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { editSelection: EditSelectionSlice } & EditSelectionActions
> = (set, get) => ({
  editSelection: initialState,

  setEditSelectionMode: (mode) => {
    set((state) => ({
      editSelection: {
        ...state.editSelection,
        mode,
        // Se mudou para single e tem múltiplos, mantém só o último
        selectedItems:
          mode === "single" && state.editSelection.selectedItems.length > 1
            ? [
                state.editSelection.selectedItems[
                  state.editSelection.selectedItems.length - 1
                ],
              ]
            : state.editSelection.selectedItems,
      },
    }));
  },

  // Seleção básica de um item

  selectEditItem: (item, onComplete) => {
    set(
      (state) => ({
        editSelection: {
          ...state.editSelection,
          selectedItems: [item],
          lastSelectedId: item.id,
          anchorId: item.id,
        },
      }),
      false, // replace = false (merge)
    );

    // Executa callback após o set síncrono do zustand
    if (onComplete) {
      onComplete();
    }
  },

  // Multipla seleção

  addToEditSelection: (item) => {
    const { editSelection } = get();

    // Se já está selecionado, ignora
    if (editSelection.selectedItems.some((i) => i.id === item.id)) {
      return;
    }

    set((state) => ({
      editSelection: {
        ...state.editSelection,
        selectedItems: [...state.editSelection.selectedItems, item],
        lastSelectedId: item.id,
        anchorId: state.editSelection.anchorId || item.id,
      },
    }));
  },

  removeFromEditSelection: (itemId) => {
    const { editSelection } = get();

    const filtered = editSelection.selectedItems.filter((i) => i.id !== itemId);

    set((state) => ({
      editSelection: {
        ...state.editSelection,
        selectedItems: filtered,
        lastSelectedId:
          filtered.length > 0 ? filtered[filtered.length - 1].id : null,
        anchorId:
          filtered.length > 0 && state.editSelection.anchorId === itemId
            ? filtered[0].id
            : state.editSelection.anchorId,
      },
    }));
  },

  toggleEditSelection: (item) => {
    const { editSelection } = get();

    const isSelected = editSelection.selectedItems.some(
      (i) => i.id === item.id
    );

    if (isSelected) {
      get().removeFromEditSelection(item.id);
    } else {
      get().addToEditSelection(item);
    }
  },

  // Selecionar todos

  selectAllForEdit: (sectionId) => {
    const { sections } = get().sections;

    let itemsToSelect: SelectedBuilderItem[] = [];

    if (sectionId) {
      // Seleciona todos os conteúdos de uma seção específica
      const section = sections.find((s) => s.id === sectionId);
      if (!section) return;

      itemsToSelect = section.content.map((content) => ({
        id: content.id,
        type: content.type,
        sectionId,
      }));
    } else {
      //  Seleciona todos os itens incluindo seções e itens de conteúdo
      sections.forEach((section) => {
        // Adiciona a seção
        itemsToSelect.push({
          id: section.id,
          type: "section" as const,
          sectionId: null,
        });

        // Adiciona todos os conteúdos da seção
        section.content.forEach((content) => {
          itemsToSelect.push({
            id: content.id,
            type: content.type,
            sectionId: section.id,
          });
        });
      });
    }

    set((state) => ({
      editSelection: {
        ...state.editSelection,
        mode: "multiple",
        selectedItems: itemsToSelect,
        lastSelectedId:
          itemsToSelect.length > 0
            ? itemsToSelect[itemsToSelect.length - 1].id
            : null,
        anchorId: itemsToSelect.length > 0 ? itemsToSelect[0].id : null,
      },
    }));
  },

  // Substitui a seleção inteira de uma vez (ex: Marquee Selection) — evita
  // disparar N updates de store (1 por item) quando o chamador já sabe a
  // lista completa
  setEditSelection: (items) => {
    set((state) => ({
      editSelection: {
        ...state.editSelection,
        mode: items.length > 1 ? "multiple" : "single",
        selectedItems: items,
        lastSelectedId:
          items.length > 0 ? items[items.length - 1].id : null,
        anchorId: items.length > 0 ? items[0].id : null,
      },
    }));
  },

  // Alcance de seleção (Shift + Click)

  selectEditRange: (targetItem) => {
    const { editSelection, sections: sectionSlice } = get();
    const sections = sectionSlice.sections;

    const { anchorId } = editSelection;

    if (!anchorId) {
      get().selectEditItem(targetItem);
      return;
    }

    const anchorItem = editSelection.selectedItems.find(
      (i) => i.id === anchorId
    );

    if (!anchorItem) {
      get().selectEditItem(targetItem);
      return;
    }

    // Pega todos os itens em ordem sequencial
    const allItems = getAllItemsFlat(sections);

    // Encontra índices do anchor e target na lista flat
    const anchorIndex = allItems.findIndex((item) => item.id === anchorId);
    const targetIndex = allItems.findIndex((item) => item.id === targetItem.id);

    if (anchorIndex === -1 || targetIndex === -1) {
      get().selectEditItem(targetItem);
      return;
    }

    // Define o range (start -> end)
    const [start, end] =
      anchorIndex < targetIndex
        ? [anchorIndex, targetIndex]
        : [targetIndex, anchorIndex];

    // Seleciona todos os itens no range
    const rangeItems = allItems.slice(start, end + 1);

    set((state) => ({
      editSelection: {
        ...state.editSelection,
        mode: "multiple",
        selectedItems: rangeItems,
        lastSelectedId: targetItem.id,
        // Mantém o anchor original para permitir extend/shrink do range
        anchorId: state.editSelection.anchorId,
      },
    }));
  },

  // Limpeza da seleção

  clearEditSelection: () => {
    set((state) => ({
      editSelection: {
        ...state.editSelection,
        selectedItems: [],
        lastSelectedId: null,
        anchorId: null,
      },
    }));
  },

  // Queries

  isEditSelected: (itemId) => {
    return get().editSelection.selectedItems.some((i) => i.id === itemId);
  },

  getEditSelectedCount: () => {
    return get().editSelection.selectedItems.length;
  },

  getEditSelectedItems: () => {
    return get().editSelection.selectedItems;
  },

  canSelectMultipleForEdit: () => {
    return get().editSelection.mode === "multiple";
  },

  getEditSelectionMode: () => {
    return get().editSelection.mode;
  },
});

// Reset do slice
export const resetEditSelectionSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    editSelection: { ...initialState },
  }));
};
