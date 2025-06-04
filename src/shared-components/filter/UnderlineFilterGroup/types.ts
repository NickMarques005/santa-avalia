export interface UnderlineFilterOption<T = string> {
  label: string;
  value: T;
}

export interface UnderlineFilterGroupProps<T = string> {
  options: UnderlineFilterOption<T>[];
  selected: T;
  onChange: (value: T) => void;
}