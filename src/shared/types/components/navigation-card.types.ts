import { IconType } from "react-icons";
import { ReactNode } from "react";

export interface NavigationCardOption<T extends string = string> {
  value: T;
  label: string;
  color: string;
  icon?: IconType;
  illustration?: (active: boolean) => ReactNode;
}

export type NavigationCardTheme = "light" | "dark";