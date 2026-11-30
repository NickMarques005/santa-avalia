import { FormThemeColor } from "@/shared/types/form/form-theme.types";
import { RatingIconType } from "@/shared/types/common/rating/rating.types";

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