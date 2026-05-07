import type { StateCreator } from "zustand";
import type {
  FormBuilderStore,
  ClipboardSlice,
  ClipboardActions,
} from "../types";
import { ClipboardItem } from "@/shared/types/features/builder/form-builder-clipboard.types";

const initialState: ClipboardSlice = {
  items: [],
  operation: null,
  sourceContext: null,
};

// Slice de clipboard interno do Form Builder
export const createClipboardSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { clipboard: ClipboardSlice } & ClipboardActions
> = (set, get) => ({
  clipboard: initialState,

  // Operações básicas

  setClipboard: (items, operation, sourceContext) => {
    set(() => ({
      clipboard: {
        items,
        operation,
        sourceContext,
      },
    }));
  },

  clearClipboard: () => {
    set(() => ({
      clipboard: {
        ...initialState,
      },
    }));
  },

  // Operações principais

  copyItemsToClipboard: (itemIds, sectionId) => {
    const { sections } = get().sections;
    const clipboardItems: ClipboardItem[] = [];

    if (!sectionId) {
      // Copiando seções
      itemIds.forEach((id) => {
        const section = sections.find((s) => s.id === id);
        if (section) {
          clipboardItems.push({
            id,
            type: "section",
            data: section,
            originalSectionId: undefined,
          });
        }
      });
    } else {
      // Copiando conteúdos de uma seção
      const section = sections.find((s) => s.id === sectionId);
      if (!section) return;

      itemIds.forEach((id) => {
        const content = section.content.find((c) => c.id === id);
        if (content) {
          clipboardItems.push({
            id,
            type: content.type,
            data: content,
            originalSectionId: sectionId,
          });
        }
      });
    }

    if (clipboardItems.length > 0) {
      set(() => ({
        clipboard: {
          items: clipboardItems,
          operation: "copy",
          sourceContext: { sectionId: sectionId || null },
        },
      }));
    }
  },

  cutItemsToClipboard: (itemIds, sectionId) => {
    // Primeiro copia
    get().copyItemsToClipboard(itemIds, sectionId);

    // Muda operation para 'cut'
    set((state) => ({
      clipboard: {
        ...state.clipboard,
        operation: "cut",
      },
    }));
  },

  // Queries

  hasClipboardContent: () => {
    return get().clipboard.items.length > 0;
  },

  getClipboardOperation: () => {
    return get().clipboard.operation;
  },

  getClipboardItems: () => {
    return get().clipboard.items;
  },

  getClipboardItemCount: () => {
    return get().clipboard.items.length;
  },

  canPaste: () => {
    return get().clipboard.items.length > 0;
  },

  // Validação
  canPasteIntoSection: () => {
    const { clipboard } = get();

    if (clipboard.items.length === 0) return false;

    // Não pode colar seções dentro de seção
    const hasSection = clipboard.items.some((item) => item.type === "section");
    if (hasSection) return false;

    return true;
  },

  canPasteAsNewSection: () => {
    const { clipboard } = get();

    if (clipboard.items.length === 0) return false;

    // Só pode colar como nova seção se clipboard tem seções
    return clipboard.items.every((item) => item.type === "section");
  },

  isItemBeingCut: (itemId) => {
    const { clipboard } = get();

    if (clipboard.operation !== "cut") return false;

    return clipboard.items.some((item) => item.id === itemId);
  },

  // Retorna todos os IDs de itens sendo recortados
  getCutItemIds: () => {
    const { clipboard } = get();

    if (clipboard.operation !== "cut") return [];

    return clipboard.items.map((item) => item.id);
  },
});

/**
 * Reset do slice
 */
export const resetClipboardSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    clipboard: { ...initialState },
  }));
};
