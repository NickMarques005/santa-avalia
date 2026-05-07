import { MappedFormContent } from "@/features/form-builder/types/builder-form-mapping.types";

export interface ContentImportableItemProps {
  item: MappedFormContent;
  isSelected: boolean;
  onToggle: () => void;
}