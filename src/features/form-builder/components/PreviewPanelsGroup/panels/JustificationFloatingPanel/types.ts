import { FormScoreResult } from "@/shared/types/features/form/form-scoring-response.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface JustificationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (justification: string) => void;
  isLoading?: boolean;
  scoreResult: FormScoreResult | null;
  themeColor?: FormThemeColor;
}