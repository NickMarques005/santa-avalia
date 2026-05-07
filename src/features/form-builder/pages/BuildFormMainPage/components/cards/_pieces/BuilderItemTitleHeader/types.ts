import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderItemTitleHeaderProps {
  title?: string;
  description?: string;
  isSelected?: boolean;
  isCollapsed?: boolean;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  titlePlaceholder?: string;
  descriptionPlaceholder?: string;
  className?: string;
  themeColor?: FormThemeColor;
}