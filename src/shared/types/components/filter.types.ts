import { IconType } from "react-icons";

export interface FilterOption<T = string> {
  label: string;
  value: T;
  icon?: IconType;
  description?: string;
  count?: number;
}

export interface FilterCardOption<T extends string = string> {
  value: T;
  label: string;
  color: string;
  icon?: React.FC<{ active?: boolean }> | IconType;
  illustration?: string;
}

export interface FilterControls<T = string> {
  selected: T | undefined;
  onChange: (value: T | undefined) => void;
  setSelected?: (v: string | T | null | undefined) => void;
  reset?: () => void;
}
