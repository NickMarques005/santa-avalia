import type { IconType } from "react-icons";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";
export interface ToolboxItemPreviewProps {
  label: string;
  icon?: IconType;
  themeColor?: FormThemeColor;
}