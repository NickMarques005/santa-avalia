import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface RubricEditorFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}