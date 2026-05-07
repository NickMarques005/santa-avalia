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
}
