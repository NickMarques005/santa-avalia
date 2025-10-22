import { PublicMenuOption } from "@/shared/types/ui/menu/public-popover-menu.types";
import { Placement } from "@floating-ui/react";

export interface PublicMenuPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  items?: PublicMenuOption[];
  userRole?: string | null;
  onOptionClick?: (key: string) => void;
  style?: React.CSSProperties;
  placement?: Placement;
}
