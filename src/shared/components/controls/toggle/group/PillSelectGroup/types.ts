export interface PillSelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export type PillSelectSize = "sm" | "md" | "lg";
export type PillSelectVariant = "default" | "admin" | "success" | "warning";

export interface PillSelectGroupProps<T extends string = string> {
  options: PillSelectOption<T>[];
  // single select
  value?: T;
  onChange?: (value: T) => void;
  // multi select
  multiple?: boolean;
  values?: T[];
  onChangeMultiple?: (values: T[]) => void;
  size?: PillSelectSize;
  variant?: PillSelectVariant;
  disabled?: boolean;
  name?: string;
}
