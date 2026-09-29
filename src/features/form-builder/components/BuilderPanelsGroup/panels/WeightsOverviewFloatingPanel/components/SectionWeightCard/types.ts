import { FormSection } from "@/features/form/types/form.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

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
