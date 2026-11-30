import { FormScoreResult } from "@/shared/types/form/form-scoring-response.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface JustificationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (justification: string) => void;
  isLoading?: boolean;
  // Nota comparada com a média (calculada ou a digitada no modo manual).
  scoreResult: Pick<FormScoreResult, "finalScore" | "averageScore"> | null;
  themeColor?: FormThemeColor;
}