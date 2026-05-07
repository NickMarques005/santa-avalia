import { FormContent } from "@/shared/types/features/form/form-content.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderContentDragOverlayProps {
  content: FormContent;
  sectionId: string;
  isSelected: boolean;
  themeColor?: FormThemeColor;
  
}