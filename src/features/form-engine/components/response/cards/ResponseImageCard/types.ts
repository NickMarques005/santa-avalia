import { FormImage } from "@/shared/types/features/form/form-content.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ResponseImageCardProps {
  content: FormImage;
  themeColor?: FormThemeColor;
  className?: string;
}