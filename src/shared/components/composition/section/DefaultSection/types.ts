import { IconType } from "react-icons";

export interface DefaultSectionProps {
  title: string;
  icon?: IconType;
  iconColor?: string;
  iconSize?: number;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  headerClassName?: string;
}