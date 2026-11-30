import { FormTitleDescription } from "@/shared/types/form/form-content.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface ResponseTitleDescriptionCardProps {
  content: FormTitleDescription;
  themeColor?: FormThemeColor;
  className?: string;
}