import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { ResponseFormNavigationMode } from "@/features/form/types/form.response.types";

export interface FormPageProgressBarProps {
  currentPage: number;
  totalPages: number;
  progress: number;
  mode: ResponseFormNavigationMode;
  themeColor?: FormThemeColor;
  className?: string;
  barHeight?: number;
  // Informações adicionais para exibição customizada
  sectionName?: string; // Nome da seção atual (modo pagination)
}
