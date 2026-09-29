import { MouseEvent } from "react";

export type CloseButtonVariant = "glass" | "filled" | "outline" | "ghost";
export type CloseButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";

export interface CloseButtonProps {
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  variant?: CloseButtonVariant;
  size?: CloseButtonSize;
  iconSize?: number;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
}
