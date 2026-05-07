import { IconType } from "react-icons";

export type ActionPanelMode = "action" | "toggle" | "navigate";
export type ActionPanelVariant = "default" | "red" | "blue" | "purple" | "green" | "orange" | "cyan";

export interface ActionPanelProps {
  title: string;
  description?: React.ReactNode;
  icon?: IconType;
  iconSize?: number;
  variant?: ActionPanelVariant;
  smallContent?: React.ReactNode;
  mode?: ActionPanelMode;
  defaultActive?: boolean;
  active?: boolean;
  onChange?: (active: boolean) => void;
  onClick?: () => void;
  onNavigate?: () => void;
  href?: string;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  ariaLabel?: string;
  iconContainer?: boolean;
}