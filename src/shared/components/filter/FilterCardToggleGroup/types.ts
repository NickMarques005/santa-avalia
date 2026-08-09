import { FilterCardOption } from "@/shared/types/components/filter.types";

export type FilterCardTheme = "light" | "dark";

export interface FilterCardToggleGroupProps<T extends string = string> {
  options: FilterCardOption<T>[];
  selected: T;
  onChange: (value: T) => void;
  counts?: Partial<Record<T, number>>;
  className?: string;
  theme?: FilterCardTheme;
}