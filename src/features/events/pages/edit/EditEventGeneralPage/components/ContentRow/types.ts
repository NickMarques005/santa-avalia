import { ReactNode } from "react";

export interface ContentRowProps {
  children: ReactNode;
  gap?: string;
  columns?: string;
  className?: string;
}