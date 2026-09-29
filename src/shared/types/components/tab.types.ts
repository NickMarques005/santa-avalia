import { IconType } from "react-icons";

export type TabOption<T extends string> = {
  label: string;
  value: T;
  icon?: IconType;
  illustration?: string;
};

export type TabVariant = "default" | "light" | "dark" | "subtle";