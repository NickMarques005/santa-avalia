import { Placement } from "@floating-ui/react";
import { MouseEvent, ReactNode, RefObject } from "react";

export interface OverflowListPopoverProps<T> {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  title?: string;
  placement?: Placement;
  maxWidth?: number;
  maxHeight?: number;
  className?: string;
  // Repassados pro BasePopover (ver useHoverPopover) — mantêm o popover
  // aberto quando o mouse entra no próprio balão de conteúdo.
  onMouseEnter?: (event: MouseEvent) => void;
  onMouseLeave?: (event: MouseEvent) => void;
}
