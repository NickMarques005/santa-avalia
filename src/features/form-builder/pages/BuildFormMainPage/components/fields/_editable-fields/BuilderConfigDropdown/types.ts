import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { IconType } from "react-icons";

export interface BuilderConfigOption<T = string> {
  value: T;
  label: string;
  icon?: IconType;
}

export interface BuilderConfigDropdownProps<T = string> {
  label: string;
  labelIcon?: IconType;
  options: BuilderConfigOption<T>[];
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  disabled?: boolean;
  dropdownMaxWidth?: number;
  toggleMinWidth?: number;
  containerClassName?: string;
  dropdownClassName?: string;
  themeColor?: FormThemeColor;
}