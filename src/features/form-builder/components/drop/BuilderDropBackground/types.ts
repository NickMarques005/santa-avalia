import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderDropBackgroundProps {
  themeColor: FormThemeColor;
  isSection?: boolean;
  minHeight?: number;
  className?: string;
}