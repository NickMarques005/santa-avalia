import { FormQuestion } from "@/shared/types/form/form-content.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface QuestionWeightCardEditorShortcut {
  label: string;
  onOpen: () => void;
}

export interface QuestionWeightCardProps {
  question: FormQuestion;
  themeColor?: FormThemeColor;
  hasManualLock: boolean;
  onToggle: (enabled: boolean) => void;
  onPercentageChange: (percentage: number) => void;
  onNavigate: () => void;
  onClearManualLock: () => void;
  editorShortcut?: QuestionWeightCardEditorShortcut;
}
