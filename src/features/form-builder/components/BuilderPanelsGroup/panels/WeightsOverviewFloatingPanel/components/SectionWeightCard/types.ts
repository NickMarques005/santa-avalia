import { FormSection } from "@/shared/types/form/form.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface SectionWeightCardProps {
  section: FormSection;
  themeColor?: FormThemeColor;
  hasManualLock: boolean;
  onToggle: (enabled: boolean) => void;
  onPercentageChange: (percentage: number) => void;
  onNavigate: () => void;
  onDistributeQuestionsEqually: () => void;
  onClearManualLock: () => void;
}
