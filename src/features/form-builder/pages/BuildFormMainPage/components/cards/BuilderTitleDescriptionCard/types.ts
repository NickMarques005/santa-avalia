import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderTitleDescriptionCardProps {
  id: string; // DnD ID
  sectionId: string;
  itemId: string;
  isSelected: boolean;
  isEditSelected: boolean;
  onSelect: () => void;
  onEditSelect: (e: React.MouseEvent<Element, MouseEvent>) => void;
  onClearSelection: () => void;
  themeColor?: FormThemeColor;
  isDragOverlayComponent?: boolean;
  "data-builder-item-id"?: string;
  "data-builder-item-type"?: string;
}
