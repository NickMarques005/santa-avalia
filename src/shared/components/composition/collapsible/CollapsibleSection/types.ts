import { IconType } from "react-icons";

export interface CollapsibleSectionProps {
  title: string;
  description?: string;
  icon?: IconType;
  iconSize?: number;
  defaultExpanded?: boolean;
  children: React.ReactNode;
  smallContent?: React.ReactNode;
}