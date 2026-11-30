import type { IconType } from "react-icons";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
export interface ToolboxItemPreviewProps {
  label: string;
  icon?: IconType;
  themeColor?: FormThemeColor;
}