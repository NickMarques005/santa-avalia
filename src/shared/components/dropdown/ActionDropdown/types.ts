import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type ActionDropdownVariant =
  | "filled-label-light"
  | "filled-label-dark"
  | "toggle-icon-light"
  | "toggle-icon-dark";

export interface ActionDropdownProps<T extends string = string> {
  label?: string;
  icon?: string;
  iconSize?: number;
  actions: ActionDropdownOption<T>[];
  onSelect: (value: T) => void;
  toggleDropdownStyle?: React.CSSProperties;
  containerDropdownStyle?: React.CSSProperties;
  dropdownMaxWidth?: number;
  variant?: ActionDropdownVariant;
  ariaLabel?: string;
}