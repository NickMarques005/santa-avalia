import { IconType } from "react-icons";

export interface FilterOption<T = string> {
  label: string;
  value: T;
  icon?: IconType;
  description?: string;
  count?: number;
}
export interface FilterControls<T = string> {
  selected: T;
  onChange: (value: T) => void;
}