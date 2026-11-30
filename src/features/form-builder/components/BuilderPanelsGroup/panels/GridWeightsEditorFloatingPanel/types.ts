import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface GridWeightsEditorFloatingPanelProps {
  isOpen: boolean;
  sectionId: string;
  questionId: string;
  onClose: () => void;
  themeColor?: FormThemeColor;
}