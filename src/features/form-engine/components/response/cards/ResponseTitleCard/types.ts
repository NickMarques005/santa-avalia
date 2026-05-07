import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ResponseTitleCardProps {
  title?: string;
  description?: string;
  bannerUrl?: string;
  imageReferenceUrl?: string;
  themeColor?: FormThemeColor;
  className?: string;
}