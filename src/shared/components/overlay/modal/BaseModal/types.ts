import { ReactNode, CSSProperties } from "react";

export type ModalSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ModalBorderRadius = "none" | "sm" | "md" | "lg" | "xl";

export interface BaseModalProps {
  children: ReactNode;
  size?: ModalSize;
  borderRadius?: ModalBorderRadius;
  modalClassName?: string;
  maxWidth?: string | number;
  maxHeight?: string | number;
  padding?: string | number;
  style?: CSSProperties;
}
