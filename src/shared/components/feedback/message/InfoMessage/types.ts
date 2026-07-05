export type InfoMessageVariant = "default" | "success" | "warning" | "error";

export interface InfoMessageProps {
  title?: string;
  description?: string;
  variant?: InfoMessageVariant;
  className?: string;
  compact?: boolean;
  hasIcon?: boolean;
  iconSize?: number;
  dismissible?: boolean;
  onDismiss?: () => void;
}
