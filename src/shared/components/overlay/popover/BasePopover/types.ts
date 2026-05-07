import { Placement } from "@floating-ui/react";
import { MotionProps, Variants } from "framer-motion";
import { RefObject } from "react";

export const DEFAULT_POPOVER_PLACEMENT: Placement = "bottom-end";

export interface BasePopoverProps extends MotionProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  animation?: Variants;
  style?: React.CSSProperties;
  triggerRef?: RefObject<HTMLElement | null>;
  autoPosition?: boolean;
  placement?: Placement;
  enableFlip?: boolean;
  maxWidth?: number | string;
  maxHeight?: number | string;
  overflowEnabled?: boolean;
}
