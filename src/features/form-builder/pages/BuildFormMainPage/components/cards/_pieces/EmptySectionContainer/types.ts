import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface EmptySectionContainerProps {
  sectionId: string;
  themeColor?: FormThemeColor;
  isDraggingToolbox?: boolean;
  isDraggingContent?: boolean;
}