import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface FormTitleCardProps {
  title?: string;
  description?: string;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  theme?: FormThemeColor;
  bannerUrl?: string;
  imageReferenceUrl?: string;
}