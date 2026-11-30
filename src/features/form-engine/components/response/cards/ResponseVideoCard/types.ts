import { FormVideo } from "@/shared/types/form/form-content.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface ResponseVideoCardProps {
  content: FormVideo;
  themeColor?: FormThemeColor;
  className?: string;
}
