import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface WeightsOverviewFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  themeColor?: FormThemeColor;
}
