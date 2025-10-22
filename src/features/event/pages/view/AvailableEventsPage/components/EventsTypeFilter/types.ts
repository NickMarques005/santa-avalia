export interface CategoryItem {
  label: string;
  value: string;
  icon?: string;
}

export interface EventsTypeFilterProps {
  categories: CategoryItem[];
  selected: string;
  onSelect: (value: string) => void;
  className?: string;
}