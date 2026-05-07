import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface RubricEditorFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}