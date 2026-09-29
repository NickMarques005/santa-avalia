import { UISide } from "@/shared/types/ui/placement.types";

export type DrawerVariant = "dark" | "light" | "glass";

export type DefaultDrawerProps = {
  open: boolean;
  onClose: () => void;
  side?: UISide;
  width?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
  variant?: DrawerVariant;
  rounded?: boolean | string;
  roundedSize?: string;
  compensateScrollbar?: boolean;
  showDragHandle?: boolean;
  /** Permite fechar arrastando o drawer. @default true */
  draggable?: boolean;
};