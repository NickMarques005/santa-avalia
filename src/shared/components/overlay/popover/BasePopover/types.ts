import { Placement } from "@floating-ui/react";
import { MotionProps, Variants } from "framer-motion";
import { MouseEvent, RefObject } from "react";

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
  // Repassados direto pro elemento flutuante (motion.div) — usados por
  // popovers "hover" que precisam continuar abertos quando o mouse entra no
  // próprio conteúdo (ver useHoverPopover).
  onMouseEnter?: (event: MouseEvent) => void;
  onMouseLeave?: (event: MouseEvent) => void;
}
