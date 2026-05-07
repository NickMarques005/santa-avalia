import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderEditableLinearScaleProps {
  scale: {
    min: number;
    max: number;
    step?: number;
    minLabel?: string;
    maxLabel?: string;
  };
  onScaleChange?: (scale: {
    min: number;
    max: number;
    step?: number;
    minLabel?: string;
    maxLabel?: string;
  }) => void;
  disabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}