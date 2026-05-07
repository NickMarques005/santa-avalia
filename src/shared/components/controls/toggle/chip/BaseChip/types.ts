export type ChipVariant =
  | "default"
  | "active"
  | "outlined"
  | "filled"
  | "ghost"
  | "danger"
  | "success"
  | "warning";

export type ChipSize = "xs" | "sm" | "md";

export interface BaseChipProps {
  label: string;
  variant?: ChipVariant;
  size?: ChipSize;
  onClick?: () => void;
  onRemove?: () => void;
  leftIcon?: React.ReactNode;
  isActive?: boolean;
  disabled?: boolean;
  className?: string;
}