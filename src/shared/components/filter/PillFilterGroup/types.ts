import { FilterOption } from "@/shared/types/components/filter.types";

export type PillFilterVariant =
  | "default"
  | "outlined"
  | "red"
  | "filled-black"
  | "category"
  | "category-red"
  | "category-blue";

export interface PillFilterGroupProps<T = string> {
  options: FilterOption<T>[];
  selected: T;
  onChange: (value: T) => void;
  variant?: PillFilterVariant;
  className?: string;
  showIcons?: boolean;
  iconSize?: number;
  hasSlider?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
}