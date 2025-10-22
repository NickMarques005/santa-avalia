export interface SelectDropdownOption<T = string> {
    label: string;
    value: T;
    iconName?: string;
}

export type ActionDropdownOption<T = string> = SelectDropdownOption<T>;

export interface ComboBoxOption {
  label: string;
  value: string;
  [key: string]: any;
}