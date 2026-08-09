import { RubricLevel } from "@/features/form/types/form-scoring.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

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