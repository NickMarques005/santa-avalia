import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface GridWeightsEditorFloatingPanelProps {
  isOpen: boolean;
  sectionId: string;
  questionId: string;
  onClose: () => void;
  themeColor?: FormThemeColor;
}