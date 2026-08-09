import { ReactNode } from "react";
import { DragActiveToolboxItem } from "../../types/builder-drag.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ToolboxDndProviderProps {
  children: ReactNode;
  onDropField: (
    fieldType: string,
    targetSectionId?: string,
    targetQuestionId?: string
  ) => void;
  themeColor?: FormThemeColor;
}

export interface ToolboxDndContextValue {
  activeToolboxItem: DragActiveToolboxItem | null;
}