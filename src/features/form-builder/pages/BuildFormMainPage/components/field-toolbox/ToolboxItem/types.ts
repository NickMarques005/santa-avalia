
import { IconType } from "react-icons";

export interface ToolboxItemProps {
  type: string;
  label: string;
  description?: string;
  icon?: IconType;
  className?: string;
  data?: Record<string, unknown>; // metadata
}