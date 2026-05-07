import { IconType } from "react-icons";

export interface BaseMessageProps {
  icon?: IconType;
  iconSize?: number;
  iconColor?: string;
  messageText: string;
  variant?: string;
  className?: string;
  style?: React.CSSProperties;
}