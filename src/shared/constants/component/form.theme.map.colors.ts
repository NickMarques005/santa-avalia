import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export const FORM_THEME_COLORS: Record<FormThemeColor, string> = {
  blue: '#3b82f6',
  purple: '#8b5cf6',
  wine: '#d857a0',
  red: '#dc2626',
  orange: '#f19035',
  white: '#a0a0a0',
  green: '#10b981',
  teal: '#14b8a6',
  indigo: '#6366f1',
  yellow: '#d8a236',
};

export function getThemeColor(themeColor: FormThemeColor): string {
  return FORM_THEME_COLORS[themeColor] || FORM_THEME_COLORS.blue;
}

export const DEFAULT_FORM_THEME_COLOR = FORM_THEME_COLORS.blue;