import { FormTitleDescription } from "@/shared/types/features/form/form-content.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ResponseTitleDescriptionCardProps {
  content: FormTitleDescription;
  themeColor?: FormThemeColor;
  className?: string;
}