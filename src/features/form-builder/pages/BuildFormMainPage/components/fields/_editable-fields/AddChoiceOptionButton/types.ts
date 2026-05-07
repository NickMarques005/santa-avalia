import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { ReactNode } from "react";
import { IconType } from "react-icons";
export type AddChoiceLeadingType = "radio" | "checkbox" | "icon" | "none";

export interface AddChoiceOptionButtonProps {
  label?: string;
  leadingType?: AddChoiceLeadingType;
  icon?: IconType;
  iconSize?: number;
  controlSize?: number;
  onClick?: () => void;
  disabled?: boolean;
  customLeading?: ReactNode;
  className?: string;
  themeColor?: FormThemeColor;
  hasDragging?: boolean;
}