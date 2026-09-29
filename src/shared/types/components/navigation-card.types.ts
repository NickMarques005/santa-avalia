import { IconType } from "react-icons";

export interface NavigationCardOption<T extends string = string> {
  value: T;
  label: string;
  color: string;
  icon?: IconType;
  illustration?: string;
}

export type NavigationCardTheme = "light" | "dark";
