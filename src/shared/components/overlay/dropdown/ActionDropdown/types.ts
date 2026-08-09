import { ActionDropdownOption, DropdownSize } from "@/shared/types/components/dropdown.types";
import {
  ButtonScheme,
  ButtonSize,
  ButtonVariant,
} from "@/shared/types/components/toggle.types";
import { DefaultRadius } from "@/shared/types/ui/radius.types";
import { IconType } from "react-icons";

export type ActionDropdownIconStyle = "flat" | "wrapped";

export type ActionDropdownPanelVariant = "light" | "dark";

export interface ActionDropdownProps<T extends string = string> {
  label?: string;
  icon?: IconType;
  iconSize?: number;
  iconOnly?: boolean;
  size?: DropdownSize;
  buttonSize?: ButtonSize;
  actions: ActionDropdownOption<T>[];
  onSelect: (value: T) => void;
  toggleDropdownStyle?: React.CSSProperties;
  toggleDropdownClassName?: string;
  containerDropdownStyle?: React.CSSProperties;
  dropdownMaxWidth?: number;
  buttonVariant?: ButtonVariant;
  buttonScheme?: ButtonScheme;
  dropdownVariant?: ActionDropdownPanelVariant;
  ariaLabel?: string;
  showChevron?: boolean;
  radius?: DefaultRadius;
  style?: React.CSSProperties;
  disabled?: boolean;
  header?: React.ReactNode;
  zIndex?: number;
  dropdownStyle?: React.CSSProperties;
  iconStyle?: ActionDropdownIconStyle;
  onOpenChange?: (open: boolean) => void;
}