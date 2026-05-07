import { MappedFormSection } from "@/features/form-builder/types/builder-form-mapping.types";

export interface SectionImportableItemProps {
  item: MappedFormSection;
  isSelected: boolean;
  onToggle: () => void;
  onSelectAllFromSection: (sectionId: string, formId: string) => void;
}