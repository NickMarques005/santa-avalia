import { FormQuestion } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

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
