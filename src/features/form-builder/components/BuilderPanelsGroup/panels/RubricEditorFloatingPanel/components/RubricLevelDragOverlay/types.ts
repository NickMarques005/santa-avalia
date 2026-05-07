import { RubricLevel } from "@/shared/types/features/form/form-scoring.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface RubricLevelDragOverlayProps {
  level: RubricLevel;
  index: number;
  themeColor?: FormThemeColor;
}