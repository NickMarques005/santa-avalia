import { ReactNode } from "react";

export interface FloatingPanelWrapperProps {
  // Overlay posicionado por cima do conteúdo (ex: um RetractableSidebar
  // `contained`) — fica fora do fluxo/scroll do children.
  overlay?: ReactNode;
  children: ReactNode;
  className?: string;
}
