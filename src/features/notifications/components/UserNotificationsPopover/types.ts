import { Placement } from "@floating-ui/react";
import { CSSProperties, RefObject } from "react";

export interface UserNotificationsPopoverProps {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  style?: CSSProperties;
  placement?: Placement;
}
