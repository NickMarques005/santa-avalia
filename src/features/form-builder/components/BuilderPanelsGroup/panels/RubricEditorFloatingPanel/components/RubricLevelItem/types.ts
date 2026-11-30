import { RubricLevel } from "@/shared/types/form/form-scoring.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface RubricLevelItemProps {
  level: RubricLevel;
  index: number;
  maxPoints: number;
  onUpdate: (levelId: string, updates: Partial<RubricLevel>) => void;
  onRemove: (levelId: string) => void;
  canRemove: boolean;
  isCollapsed: boolean;
  onToggleCollapse: (levelId: string) => void;
  themeColor?: FormThemeColor;
  overlayHeight: number;
}