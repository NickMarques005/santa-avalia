import { IconType } from "react-icons";

export type MuiMenuOptionVariant = "default" | "danger";

export interface MuiMenuOption {
  label: string;
  icon: IconType;
  onClick: () => void;
  variant?: MuiMenuOptionVariant;
  disabled?: boolean;
}

export interface MuiMenuDropdownProps {
  options: MuiMenuOption[];
  triggerIcon?: IconType;
  triggerIconSize?: number;
  triggerIconColor?: string;
  disabled?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}