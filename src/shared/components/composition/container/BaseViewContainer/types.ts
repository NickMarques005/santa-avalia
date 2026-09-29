import { ReactNode, CSSProperties } from "react";

export interface BaseViewContainerProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  "aria-label"?: string;
}
