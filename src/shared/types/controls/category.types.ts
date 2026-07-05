import { IconType } from "react-icons";

export interface CategoryItem<T extends string = string> {
  label: string;
  value: T;
  icon?: IconType;
  count?: number;
}
