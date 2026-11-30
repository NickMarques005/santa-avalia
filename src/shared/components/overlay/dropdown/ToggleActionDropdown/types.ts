import type { IconType } from "react-icons";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { DefaultRadius } from "@/shared/types/ui/radius.types";
export type ToggleActionDropdownVariant = "toggle-icon-light" | "toggle-icon-dark" | "toggle-icon-simple";
export interface ToggleActionDropdownProps<T extends string = string> {
  icon?: IconType;
  iconSize?: number;
  actions: ActionDropdownOption<T>[];
  activeActions?: T[];
  onToggle: (value: T) => void;
  toggleDropdownStyle?: React.CSSProperties;
  containerDropdownStyle?: React.CSSProperties;
  dropdownMaxWidth?: number;
  variant?: ToggleActionDropdownVariant;
  ariaLabel?: string;
  radius?: DefaultRadius;
  dropdownClassName?: string;
  containerClassName?: string;
  dropdownOptionClassName?: string;
  dropdownOptionActiveClassName?: string;
}