import { FormContent } from "@/shared/types/form/form-content.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderContentDragOverlayProps {
  content: FormContent;
  sectionId: string;
  isSelected: boolean;
  themeColor?: FormThemeColor;
  
}