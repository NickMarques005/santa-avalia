import { AppMenuSection } from "@/shared/types/ui/menu/app-popover-menu.types";
import { Placement } from "@floating-ui/react";
import { ReactNode } from "react";

export interface AppMenuPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  sections?: AppMenuSection[];
  userRole?: string | null;
  isAdminArea?: boolean;
  onOptionClick?: (optionKey: string) => void;
  style?: React.CSSProperties;
  children?: ReactNode;
  placement: Placement;
}
