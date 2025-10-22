export interface ViewToggleControls<T = string | number | boolean> {
  selected: T;
  onChange: (value: T) => void;
  reset?: () => void;
}

export interface FilterControls<T extends string = string> {
  selected: T | undefined;
  onChange: (newValue: T | undefined) => void;
  setSelected?: (v: T | string | null | undefined) => void;
  reset?: () => void;
}

export interface SorterControls<T extends string = string> {
  selected: T | undefined;
  onChange: (newValue: T | string | null | undefined) => void;
  setSelected?: (v: T | string | null | undefined) => void;
  reset?: () => void;
}