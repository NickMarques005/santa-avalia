import { IconType } from "react-icons";

export interface SidebarToggleProps {
  onClick?: (e?: React.MouseEvent) => void;
  title?: string;
  ariaLabel?: string;
  ariaPressed?: boolean;
  icon?: IconType;
  outlined?: boolean;
  size?: number;
  className?: string;
  disabled?: boolean;
}