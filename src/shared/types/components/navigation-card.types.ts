import { IconType } from "react-icons";

export interface NavigationCardOption<T extends string = string> {
  value: T;
  label: string;
  color: string;
  icon?: IconType;
  illustration?: string;
  count?: number;
}

export type NavigationCardTheme = "light" | "dark";

export type NavigationCardSize = "default" | "compact";
