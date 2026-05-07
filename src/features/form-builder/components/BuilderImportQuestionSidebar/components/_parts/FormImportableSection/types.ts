import { FlatMappedForm } from "@/features/form-builder/types/builder-form-mapping.types";

export interface FormImportableSectionProps {
  mappedForm: FlatMappedForm
  selectedItemIds: Set<string>;
  onToggleItem: (itemId: string) => void;
  onSelectAllFromForm: (formId: string, shouldSelect: boolean) => void;
  onSelectAllFromSection: (sectionId: string, formId: string) => void;
  isSelected: (itemId: string) => boolean;
}