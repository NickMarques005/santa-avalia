import { CategoryItem } from "@/shared/types/controls/category.types";

export interface EventsTypeFilterProps {
  categories: CategoryItem[];
  selected: string;
  onSelect: (value: string) => void;
  className?: string;
}
