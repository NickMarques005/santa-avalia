import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { DefaultRadius } from "@/shared/types/ui/radius.types";
import { IconType } from "react-icons";

export type ActionDropdownVariant =
  | "filled-label-light"
  | "filled-label-dark"
  | "toggle-icon-light"
  | "toggle-icon-dark"
  | "action";

export interface ActionDropdownProps<T extends string = string> {
  label?: string;
  icon?: IconType;
  iconSize?: number;
  actions: ActionDropdownOption<T>[];
  onSelect: (value: T) => void;
  toggleDropdownStyle?: React.CSSProperties;
  containerDropdownStyle?: React.CSSProperties;
  dropdownMaxWidth?: number;
  variant?: ActionDropdownVariant;
  ariaLabel?: string;
  showChevron?: boolean;
  radius?: DefaultRadius;
  style?: React.CSSProperties;
  disabled?: boolean;
  header?: React.ReactNode;
}