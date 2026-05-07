import { Placement } from "@floating-ui/react";
import { ReactNode } from "react";

export interface CustomBalloonProps {
  triggerButton: ReactNode;
  children: ReactNode;
  placement?: Placement;
  offsetDistance?: number;
  maxWidth?: number;
  variant?: "light" | "dark";
  ariaLabel?: string;
  className?: string;
  balloonClassName?: string;
  onOpenChange?: (isOpen: boolean) => void;
}