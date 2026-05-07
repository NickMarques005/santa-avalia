import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ThemeSidebarColorContentProps {
  selectedColor: FormThemeColor;
  onColorSelect: (color: FormThemeColor) => void;
}