export interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  initialWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  initialHeight?: number;
  minHeight?: number;
  maxHeight?: number;
  storageKey?: string;
}