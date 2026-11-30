import { IconType } from "react-icons";
import { ControlSize } from "../ui/control.types";
import type { ResourceStatusEntry } from "@/shared/constants/component/resource-status-tone.config";

export type DropdownOptionVariant =
  | "default"
  | "danger"
  | "success"
  | "warning";
export interface SelectDropdownOption<T = string> {
  label: string;
  description?: string;
  // Selo de status ao lado do rótulo (só na lista, não no toggle).
  badge?: ResourceStatusEntry;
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
  // Handler da própria ação — alternativa ao `onSelect` do dropdown.
  onClick?: () => void;
}

export interface ComboBoxOption {
  label: string;
  value: string;
  variant?: DropdownOptionVariant;
  hasBottomDivider?: boolean;
  // Texto curto ao lado do rótulo na lista.
  status?: React.ReactNode;
}

export type DropdownVariant = "red" | "black" | "blue" | "none";
export type DropdownRadius = "rounded" | "pill" | "circle" | "square";
export type DropdownSize = ControlSize;
