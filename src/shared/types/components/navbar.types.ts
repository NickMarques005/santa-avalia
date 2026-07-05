import { IconType } from "react-icons";

export type NavOption<T extends string> = {
  label: string;
  value: T;
  icon?: IconType;
  path: string;
};

export type NavVariant = "default" | "light" | "outlined" | "ghost";
export type NavLayout = "vertical" | "horizontal" | "grid";