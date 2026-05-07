import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ThemeColorCardProps {
  color: FormThemeColor;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}