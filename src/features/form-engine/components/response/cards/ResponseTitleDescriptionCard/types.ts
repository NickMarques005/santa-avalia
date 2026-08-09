import { FormTitleDescription } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ResponseTitleDescriptionCardProps {
  content: FormTitleDescription;
  themeColor?: FormThemeColor;
  className?: string;
}