import type React from "react";
import type { IconType } from "react-icons";

export interface ChoiceButtonProps {
  label: React.ReactNode;
  icon?: IconType;
  iconSize?: number;
  active?: boolean;
  onClick: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}
