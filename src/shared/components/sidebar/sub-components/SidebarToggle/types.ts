export interface SidebarToggleProps {
  onClick?: (e?: React.MouseEvent) => void;
  title?: string;
  ariaLabel?: string;
  ariaPressed?: boolean;
  iconName?: string;
  outlined?: boolean;
  size?: number;
  className?: string;
  disabled?: boolean;
}