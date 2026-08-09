import { FormContent } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderContentDragOverlayProps {
  content: FormContent;
  sectionId: string;
  isSelected: boolean;
  themeColor?: FormThemeColor;
  
}