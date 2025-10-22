import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export interface SelectDropdownProps<T = string> {
  options: SelectDropdownOption<T>[];
  selected: T | undefined;
  onChange: (value: T) => void;
  placeholder?: string;
  toggleDropdownStyle?: React.CSSProperties;
  containerDropdownStyle?: React.CSSProperties;
  dropdownMaxWidth?: number;
  iconName?: string;
  selectedIconName?: string;
  showHeader?: boolean;
  title?: string;
  titleIconName?: string;
  labelText?: string;
  context?: "modal" | "floating-panel" | "default";
}