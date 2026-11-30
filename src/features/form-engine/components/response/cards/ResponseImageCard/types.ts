import { FormImage } from "@/shared/types/form/form-content.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface ResponseImageCardProps {
  content: FormImage;
  themeColor?: FormThemeColor;
  className?: string;
}