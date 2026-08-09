import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ThemeSidebarColorContentProps {
  selectedColor: FormThemeColor;
  onColorSelect: (color: FormThemeColor) => void;
}