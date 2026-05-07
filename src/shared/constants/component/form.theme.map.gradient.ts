import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export const FORM_THEME_GRADIENTS: Record<FormThemeColor, string> = {
  blue: 'linear-gradient(135deg, #98a4f5, #0d4bd1)',
  purple: 'linear-gradient(135deg, #c6a0f1, #790dd1)',
  wine: 'linear-gradient(135deg, #ed8ad6, #d10dc4)',
  red: 'linear-gradient(135deg, #ef8a8a, #d10d0d)',
  orange: 'linear-gradient(135deg, #efb08e, #d1580d)',
  white: 'linear-gradient(135deg, #dedddd, #a0a0a0)',
  green: 'linear-gradient(135deg, #97ee8a, #27d10d)',
  teal: 'linear-gradient(135deg, #90eea9, #0dd17f)',
  indigo: 'linear-gradient(135deg, #9f9bf0, #0d31d1)',
  yellow: 'linear-gradient(135deg, #ede797, #d1900d)',
};

export function getThemeGradient(themeColor: FormThemeColor): string {
  return FORM_THEME_GRADIENTS[themeColor] || FORM_THEME_GRADIENTS.blue;
}

export const DEFAULT_GRADIENT = FORM_THEME_GRADIENTS.blue;