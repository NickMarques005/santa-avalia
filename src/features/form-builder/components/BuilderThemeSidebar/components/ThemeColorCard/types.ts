import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ThemeColorCardProps {
  color: FormThemeColor;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  compact?: boolean;
}