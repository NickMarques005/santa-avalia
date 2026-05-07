import { FlatMappedForm } from "@/features/form-builder/types/builder-form-mapping.types";

export interface ImportQuestionsSidebarContentProps {
  mappedForms: FlatMappedForm[];
  selectedItemIds: Set<string>;
  onToggleItem: (itemId: string) => void;
  onSelectAllFromForm: (formId: string, shouldSelect: boolean) => void;
  onSelectAllFromSection: (sectionId: string, formId: string) => void;
  isSelected: (itemId: string) => boolean;
}