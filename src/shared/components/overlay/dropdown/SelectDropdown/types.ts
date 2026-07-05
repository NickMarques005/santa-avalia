import {
  DropdownRadius,
  DropdownSize,
  DropdownVariant,
  SelectDropdownOption,
} from "@/shared/types/components/dropdown.types";
import { IconType } from "react-icons";

export interface SelectDropdownProps<T = string> {
  options: SelectDropdownOption<T>[];
  selected: T | undefined;
  // Atualizado: aceita undefined para suportar showClearOption
  onChange?: (value: T | undefined) => void;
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
  variant?: DropdownVariant;
  radius?: DropdownRadius;
  size?: DropdownSize;
  dropdownClassName?: string;
  containerClassName?: string;
  dropdownOptionClassName?: string;
  dropdownOptionActiveClassName?: string;
  disabled?: boolean;
  showClearOption?: boolean;
  clearOptionLabel?: string;
}
