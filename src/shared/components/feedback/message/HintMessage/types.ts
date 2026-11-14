import { IconType } from "react-icons";

export type HintMessageVariant =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "neutral";

export interface HintMessageProps {
  children: React.ReactNode;
  variant?: HintMessageVariant;
  themeColor?: string;
  icon?: IconType;
  iconSize?: number;
  className?: string;
  /** "X" no canto direito — ligado por padrão. */
  dismissible?: boolean;
  onDismiss?: () => void;
}
