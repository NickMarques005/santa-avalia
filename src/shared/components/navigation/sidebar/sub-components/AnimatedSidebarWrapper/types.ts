export type SidebarPosition = "left" | "right" | "bottom";

export type SidebarAnimationType =
  | "slide-fade-left"
  | "slide-fade-right"
  | "slide-fade-bottom"
  | "fade"
  | "scale-fade";

export interface AnimatedSidebarWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: SidebarPosition;
  animationType?: SidebarAnimationType;
  width?: string | number;
  height?: string | number;
  showOverlay?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  lockScroll?: boolean;
  className?: string;
  slideDistance?: number;
  ariaLabel?: string;
}
