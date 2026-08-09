import { FormImage } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ResponseImageCardProps {
  content: FormImage;
  themeColor?: FormThemeColor;
  className?: string;
}