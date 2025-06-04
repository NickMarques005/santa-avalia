import { ReactNode } from "react";

export interface BaseLinkProps {
  navigateTo: () => void;
  children: ReactNode;
  variant?: Variant;
  isToggle?: boolean;
}

export type Variant =
  | "light"
  | "white"
  | "custom-circular-filled"
  | "custom-filled-gray";
