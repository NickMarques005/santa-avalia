import { ReactNode } from "react";
import { DragActiveToolboxItem } from "../../types/builder-drag.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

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