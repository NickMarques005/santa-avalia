export type ResizeHandleAxis =
  | "s"
  | "w"
  | "e"
  | "n"
  | "sw"
  | "nw"
  | "se"
  | "ne";

export interface ResizableImageProps {
  src: string;
  alt?: string;
  initialWidth?: number;
  maxWidth?: number;
  minWidth?: number;
  minHeight?: number;
  aspectRatio?: number;
  lockAspectRatio?: boolean;
  resizeHandles?: ResizeHandleAxis[];
  onResize?: (newWidth: number, newHeight: number) => void;
  onResizeStart?: () => void;
  onResizeStop?: (finalWidth: number, finalHeight: number) => void;
  className?: string;
  containerSelector?: string; // default: "[data-resizable-container]"
}