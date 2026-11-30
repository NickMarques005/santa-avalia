import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface ThemeColorCardProps {
  color: FormThemeColor;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  compact?: boolean;
}