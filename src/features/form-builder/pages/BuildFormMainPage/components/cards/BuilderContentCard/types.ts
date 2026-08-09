import { FormContent } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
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