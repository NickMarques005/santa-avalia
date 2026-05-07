import { IconType } from "react-icons";

export type TabOption<T extends string> = {
  label: string;
  value: T;
  icon?: IconType;
};
export type TabVariant = "default" | "light" | "dark" | "subtle";