import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ChoiceWeightsEditorFloatingPanelProps {
  isOpen: boolean;
  sectionId: string;
  questionId: string;
  onClose: () => void;
  themeColor?: FormThemeColor;
}