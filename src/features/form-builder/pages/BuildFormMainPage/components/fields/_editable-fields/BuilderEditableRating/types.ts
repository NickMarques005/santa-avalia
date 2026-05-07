import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { RatingIconType } from "@/shared/types/features/rating/rating.types";

export interface BuilderEditableRatingProps {
  scale: {
    max: number;
    icon?: RatingIconType;
  };
  onScaleChange?: (scale: { max: number; icon?: RatingIconType }) => void;
  disabled?: boolean;
  className?: string;
  themeColor?: FormThemeColor;
}