import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface ScoringManagementFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}