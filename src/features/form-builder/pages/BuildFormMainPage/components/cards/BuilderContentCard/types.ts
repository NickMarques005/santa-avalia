import { FormContent } from "@/shared/types/features/form/form-content.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { ReactNode } from "react";

export interface BuilderContentCardProps {
  sectionId: string;
  content: FormContent;
  isSelected: boolean;
  onSelect: () => void;
  onClearSelection: () => void;
  themeColor?: FormThemeColor;
  questionFieldContent?: ReactNode;
  "data-builder-item-id"?: string;
  "data-builder-item-type"?: string;
}