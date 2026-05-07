import { MappedFormImportableItem } from "@/features/form-builder/types/builder-form-mapping.types";

export interface ImportableItemsListProps {
  items: MappedFormImportableItem[];
  selectedItemIds: Set<string>;
  onToggleItem: (itemId: string) => void;
  onSelectAllFromSection: (sectionId: string, formId: string) => void;
  isSelected: (itemId: string) => boolean;
}
