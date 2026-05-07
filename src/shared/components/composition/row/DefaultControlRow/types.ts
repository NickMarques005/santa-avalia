import { ReactNode } from "react";

export interface DefaultControlRowProps {
  children: ReactNode;
  className?: string;
  gap?: string;
  justifyContent?: "space-between" | "flex-start" | "flex-end" | "center" | "space-around" | "space-evenly";
  alignItems?: "center" | "flex-start" | "flex-end" | "stretch" | "baseline";
  wrap?: boolean;
  fullWidth?: boolean;
}