import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { IconType } from "react-icons";

export type SelectDropdownVariant = "red" | "black" | "blue" | "none";
export type SelectDropdownRadius = "rounded" | "pill" | "circle" | "square";
export type SelectDropdownSize = "sm" | "md" | "lg";

export interface SelectDropdownProps<T = string> {
  options: SelectDropdownOption<T>[];
  selected: T | undefined;
  onChange?: (value: T) => void;
  placeholder?: string;
  toggleDropdownStyle?: React.CSSProperties;
  containerDropdownStyle?: React.CSSProperties;
  dropdownMaxWidth?: number;
  icon?: IconType;
  selectedIcon?: IconType;
  showHeader?: boolean;
  title?: string;
  titleIcon?: IconType;
  labelText?: string;
  context?: "modal" | "floating-panel" | "default";
  variant?: SelectDropdownVariant;
  radius?: SelectDropdownRadius;
  size?: SelectDropdownSize;
  dropdownClassName?: string;
  containerClassName?: string;
  dropdownOptionClassName?: string;
  dropdownOptionActiveClassName?: string;
  disabled?: boolean;
}
