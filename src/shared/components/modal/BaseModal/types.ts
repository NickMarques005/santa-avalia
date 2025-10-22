import { ReactNode } from "react";

export interface BaseModalProps {
  children: ReactNode;
  onClose?: () => void;
  isBlocking?: boolean;
  size: "sm" | "md" | "lg"
};