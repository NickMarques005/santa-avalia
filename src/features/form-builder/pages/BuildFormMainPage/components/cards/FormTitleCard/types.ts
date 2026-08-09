import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface FormTitleCardProps {
  title?: string;
  description?: string;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  theme?: FormThemeColor;
  bannerUrl?: string;
  imageReferenceUrl?: string;
}