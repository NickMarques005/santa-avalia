import { FormVideo } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ResponseVideoCardProps {
  content: FormVideo;
  themeColor?: FormThemeColor;
  className?: string;
}
