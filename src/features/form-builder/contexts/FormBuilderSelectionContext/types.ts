import { BuilderItemType, SelectedBuilderItem } from "@/shared/types/features/builder/form-builder-selection.types";

export interface FormBuilderSelectionContextValue {
  selectedItem: SelectedBuilderItem | null;
  selectSection: (sectionId: string) => void;
  selectQuestion: (sectionId: string, questionId: string) => void;
  selectTitleDescription: (sectionId: string, itemId: string) => void;
  selectImage: (sectionId: string, itemId: string) => void;
  selectItem: (item: SelectedBuilderItem) => void;
  clearSelection: () => void;
  isItemSelected: (id: string, type: BuilderItemType) => boolean;
  isContentSelected: (id: string) => boolean;
  isSectionSelected: (sectionId: string) => boolean;
}

export interface FormBuilderSelectionProviderProps {
  children: React.ReactNode;
}