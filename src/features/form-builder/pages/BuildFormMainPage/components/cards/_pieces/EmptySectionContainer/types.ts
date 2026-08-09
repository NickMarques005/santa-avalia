import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface EmptySectionContainerProps {
  sectionId: string;
  themeColor?: FormThemeColor;
  isDraggingToolbox?: boolean;
  isDraggingContent?: boolean;
}