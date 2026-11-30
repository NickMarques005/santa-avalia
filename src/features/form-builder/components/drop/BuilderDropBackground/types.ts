import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderDropBackgroundProps {
  themeColor: FormThemeColor;
  isSection?: boolean;
  minHeight?: number;
  className?: string;
}