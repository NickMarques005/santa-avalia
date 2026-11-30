import { RubricLevel } from "@/shared/types/form/form-scoring.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface RubricLevelDragOverlayProps {
  level: RubricLevel;
  index: number;
  themeColor?: FormThemeColor;
}