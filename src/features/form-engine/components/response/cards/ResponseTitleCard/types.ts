import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ResponseTitleCardProps {
  title?: string;
  description?: string;
  bannerUrl?: string;
  imageReferenceUrl?: string;
  themeColor?: FormThemeColor;
  className?: string;
}