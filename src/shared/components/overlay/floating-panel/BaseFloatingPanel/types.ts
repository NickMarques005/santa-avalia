type PanelSize = "xss" | "xs" | "sm" | "md" | "lg" | "xl" | "full";

export interface BaseFloatingPanelProps {
  isOpen: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  onExited?: () => void;
  children?: React.ReactNode;
  size?: PanelSize;
  hasOverlay?: boolean;
  className?: string;
  contentClassName?: string;
  overlayClassName?: string;
  stopPropagation?: boolean;
  height?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
  overlayDismissible?: boolean;
  // id do título do painel (ex: o `titleId` do FloatingPanelHeader) — vira o aria-labelledby do dialog.
  ariaLabelledBy?: string;
  // overflow do wrapper de conteúdo (.content) — ex: "hidden" pra desligar o
  // scroll nesse nível quando um FloatingPanelContent interno (ou wrapper
  // próprio em flex column) já cuida do próprio scroll, mantendo header/footer
  // fixos. Default do CSS é "auto".
  overflow?: React.CSSProperties["overflow"];
}
