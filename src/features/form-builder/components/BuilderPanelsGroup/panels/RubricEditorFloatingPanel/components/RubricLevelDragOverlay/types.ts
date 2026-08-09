import { RubricLevel } from "@/features/form/types/form-scoring.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface RubricLevelDragOverlayProps {
  level: RubricLevel;
  index: number;
  themeColor?: FormThemeColor;
}