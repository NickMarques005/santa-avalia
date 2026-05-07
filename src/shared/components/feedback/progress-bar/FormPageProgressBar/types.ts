import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { ResponseFormNavigationMode } from "@/shared/types/features/form/form.response.types";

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
