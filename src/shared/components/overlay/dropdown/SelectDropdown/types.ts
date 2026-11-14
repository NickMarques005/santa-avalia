import {
  DropdownRadius,
  DropdownSize,
  DropdownVariant,
  SelectDropdownOption,
} from "@/shared/types/components/dropdown.types";
import { IconType } from "react-icons";

interface SelectDropdownBaseProps<T> {
  options: SelectDropdownOption<T>[];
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
  /** Bloqueia a abertura sem esmaecer (visualização de respostas). */
  readOnly?: boolean;
}

interface SelectDropdownWithClearProps<T> extends SelectDropdownBaseProps<T> {
  showClearOption: true;
  clearOptionLabel?: string;
  selected?: T;
  onChange?: (value: T | undefined) => void;
}

interface SelectDropdownWithoutClearProps<
  T,
> extends SelectDropdownBaseProps<T> {
  showClearOption?: false;
  clearOptionLabel?: string;
  selected?: T;
  onChange?: (value: T) => void;
}

export type SelectDropdownProps<T = string> =
  | SelectDropdownWithClearProps<T>
  | SelectDropdownWithoutClearProps<T>;
