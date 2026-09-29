import { IconType } from "react-icons";
import { ControlSize } from "../ui/control.types";

export type DropdownOptionVariant =
  | "default"
  | "danger"
  | "success"
  | "warning";
export interface SelectDropdownOption<T = string> {
  label: string;
  description?: string;
  value: T;
  icon?: IconType;
  hasBottomDivider?: boolean;
}
export interface ActionDropdownOption<T = string> {
  label: string;
  description?: string;
  value: T;
  icon?: IconType;
  variant?: DropdownOptionVariant;
  hasBottomDivider?: boolean;
  submenu?: ActionDropdownOption<T>[];
  disabled?: boolean;
}

export interface ComboBoxOption {
  label: string;
  value: string;
  variant?: DropdownOptionVariant;
  hasBottomDivider?: boolean;
  [key: string]: any;
}

export type DropdownVariant = "red" | "black" | "blue" | "none";
export type DropdownRadius = "rounded" | "pill" | "circle" | "square";
export type DropdownSize = ControlSize;
