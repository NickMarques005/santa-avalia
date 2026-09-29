import { Placement } from "@floating-ui/react";
import { ReactNode } from "react";

export interface HoverOverflowListWrapProps<T> {
  // Trigger arbitrário (ex.: badge "+X" já estilizado pela página que usa) —
  // diferente de HoverInfoIconWrap, que sempre renderiza um ícone fixo.
  children: ReactNode;
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  title?: string;
  placement?: Placement;
  maxWidth?: number;
  maxHeight?: number;
  className?: string;
  ariaLabel?: string;
}
