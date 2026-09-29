import type { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";

export interface FormBuilderEditSelectionContextValue {
  // State
  selectedItems: SelectedBuilderItem[];
  mode: "single" | "multiple";
  lastSelectedId: string | null;
  anchorId: string | null;

  // Operações de seleção
  selectEditItem: (item: SelectedBuilderItem) => void;
  addToEditSelection: (item: SelectedBuilderItem) => void;
  removeFromEditSelection: (itemId: string) => void;
  toggleEditSelection: (item: SelectedBuilderItem) => void;
  selectEditRange: (targetItem: SelectedBuilderItem) => void;
  clearEditSelection: () => void;

  // Selecionar todos
  selectAllForEdit: (sectionId?: string) => void;
  selectAllInSection: (sectionId: string) => void;

  // Substitui a seleção inteira de uma vez (ex: Marquee Selection)
  setEditSelection: (items: SelectedBuilderItem[]) => void;

  // Queries
  isEditSelected: (itemId: string) => boolean;
  getEditSelectedCount: () => number;
  getEditSelectedItems: () => SelectedBuilderItem[];
  canSelectMultiple: () => boolean;

  // Controles
  setEditSelectionMode: (mode: "single" | "multiple") => void;
}

export interface FormBuilderEditSelectionProviderProps {
  children: React.ReactNode;
}
