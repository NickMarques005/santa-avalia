import type { IconType } from "react-icons";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";
export interface BuilderToolboxDragOverlayProps {
  label: string;
  icon?: IconType;
  themeColor?: FormThemeColor;
}