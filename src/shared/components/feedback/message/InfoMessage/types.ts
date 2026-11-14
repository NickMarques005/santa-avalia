import type { ReactNode } from "react";

export type InfoMessageVariant = "default" | "success" | "warning" | "error";

export interface InfoMessageProps {
  title?: string;
  description?: string;
  variant?: InfoMessageVariant;
  className?: string;
  compact?: boolean;
  hasIcon?: boolean;
  iconSize?: number;
  // Botões/links abaixo do texto.
  actions?: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}
