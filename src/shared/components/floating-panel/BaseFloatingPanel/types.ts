type Size = "sm" | "md" | "lg" | "xl" | "full";

export interface BaseFloatingPanelProps {
  isOpen: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  onExited?: () => void;
  children?: React.ReactNode;
  size?: Size;
  hasOverlay?: boolean;
  className?: string;
  stopPropagation?: boolean;
  height?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
}
