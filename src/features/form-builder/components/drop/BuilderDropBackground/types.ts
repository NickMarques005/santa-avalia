import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderDropBackgroundProps {
  themeColor: FormThemeColor;
  isSection?: boolean;
  minHeight?: number;
  className?: string;
}