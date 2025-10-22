export interface FilterOption<T = string> {
  label: string;
  value: T;
  icon?: string;
  description?: string;
  count?: number;
}

export interface FilterControls<T = string> {
  selected: T;
  onChange: (value: T) => void;
}