import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ScoringManagementFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}