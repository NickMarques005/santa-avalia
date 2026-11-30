import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface RubricEditorFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}