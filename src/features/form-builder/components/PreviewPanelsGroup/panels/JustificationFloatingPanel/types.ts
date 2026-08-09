import { FormScoreResult } from "@/features/form/types/form-scoring-response.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface JustificationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (justification: string) => void;
  isLoading?: boolean;
  scoreResult: FormScoreResult | null;
  themeColor?: FormThemeColor;
}