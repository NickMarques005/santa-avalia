import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface WeightsOverviewFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}
